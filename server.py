"""Local SineEvren server. Run with Python 3.10 or newer."""
import argparse
import base64
import binascii
import getpass
import hashlib
import json
import os
import re
import secrets
import sqlite3
import threading
import time
from datetime import date, datetime, timezone
from http import HTTPStatus
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

try:
    import psycopg
    from psycopg.rows import dict_row
except ImportError:
    psycopg = None

DB_ERRORS = (sqlite3.Error, psycopg.Error) if psycopg else (sqlite3.Error,)
DB_CONFLICTS = (sqlite3.IntegrityError, psycopg.IntegrityError) if psycopg else (sqlite3.IntegrityError,)

ROOT = Path(__file__).resolve().parent
SEED = json.loads((ROOT / "seed-index.json").read_text(encoding="utf-8"))
PUBLIC = {
    "/": ("index.html", "text/html"),
    "/index.html": ("index.html", "text/html"),
    "/cinema-background.webp": ("cinema-background.webp", "image/webp"),
    "/styles.css": ("styles.css", "text/css"),
    "/marvel-background.webp": ("marvel-background.webp", "image/webp"),
    **{f"/{name}.js": (f"{name}.js", "text/javascript") for name in ("app", "data", "i18n")},
}
EMPTY = {
    "customCategories": [], "customMovies": [], "movieOverrides": {},
    "deletedMovieIds": [], "customThreads": [], "customEntries": {},
    "deletedThreadIds": [], "deletedEntryIds": [], "pinnedThreadIds": [],
}
ADMIN_ACTIONS = {
    "movie", "deleteMovie", "category", "deleteCategory", "pinThread",
    "deleteThread", "deleteEntry", "importCatalog", "updatePost", "deletePost",
    "addGallery", "deleteGallery", "addSlider", "deleteSlider", "moveSlider", "siteText",
}
BADGES = {"Team Marvel", "Team DC", "Sinefil"}
TTL = 7 * 24 * 3600
ATTEMPTS = {}
ATTEMPTS_LOCK = threading.Lock()


class RequestError(Exception):
    def __init__(self, status, key):
        self.status = status
        self.key = key


def require(condition, status=400, key="invalidData"):
    if not condition:
        raise RequestError(status, key)


class PostgresDatabase:
    def __init__(self, url):
        if psycopg is None:
            raise RuntimeError("Install requirements.txt for PostgreSQL")
        self.connection = psycopg.connect(url, row_factory=dict_row, connect_timeout=8)

    def execute(self, sql, values=()):
        return self.connection.execute(sql.replace("?", "%s"), values)

    def executescript(self, script):
        for statement in script.split(";"):
            if statement.strip():
                self.execute(statement)

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc, traceback):
        if exc_type is None:
            self.connection.commit()
        else:
            self.connection.rollback()

    def close(self):
        self.connection.close()


def begin_write(db):
    if isinstance(db, PostgresDatabase):
        # The application updates a shared content document in one transaction.
        db.execute("SELECT pg_advisory_xact_lock(576483239)")
    else:
        db.execute("BEGIN IMMEDIATE")


def database():
    url = os.environ.get("DATABASE_URL")
    if url:
        return PostgresDatabase(url)
    path = Path(os.environ.get("SINEVERSE_DB", ROOT / "var" / "sineverse.sqlite3"))
    path.parent.mkdir(parents=True, exist_ok=True)
    db = sqlite3.connect(path, timeout=10)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON")
    return db


def initialize(db):
    db.executescript("""
        CREATE TABLE IF NOT EXISTS site_text (
            lang TEXT NOT NULL, text_key TEXT NOT NULL, value TEXT NOT NULL,
            PRIMARY KEY (lang, text_key)
        );
        CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY, username TEXT NOT NULL, name_key TEXT NOT NULL UNIQUE,
            email TEXT NOT NULL UNIQUE, password TEXT NOT NULL,
            role TEXT NOT NULL CHECK(role IN ('admin','user')), badge TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS sessions (
            token TEXT PRIMARY KEY, uid TEXT NOT NULL REFERENCES users(id), expires BIGINT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS content (
            id INTEGER PRIMARY KEY CHECK(id = 1), body TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS initial_content (
            id INTEGER PRIMARY KEY CHECK(id = 1), body TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS watchlist (
            uid TEXT NOT NULL REFERENCES users(id), movie TEXT NOT NULL, PRIMARY KEY(uid, movie)
        );
        CREATE TABLE IF NOT EXISTS editorial_posts (
            id TEXT PRIMARY KEY, kind TEXT NOT NULL, title TEXT NOT NULL,
            event_date TEXT NOT NULL, description TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS gallery (
            id TEXT PRIMARY KEY, title TEXT NOT NULL, mime TEXT NOT NULL,
            image BYTEA NOT NULL, added_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS home_slider (
            id TEXT PRIMARY KEY, title TEXT NOT NULL, mime TEXT NOT NULL,
            image BYTEA NOT NULL, sort_order INTEGER NOT NULL, added_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS votes (
            uid TEXT NOT NULL REFERENCES users(id), kind TEXT NOT NULL,
            target TEXT NOT NULL, value INTEGER NOT NULL, PRIMARY KEY(uid, kind, target)
        );
    """)
    if isinstance(db, PostgresDatabase):
        db.execute("ALTER TABLE users ADD COLUMN IF NOT EXISTS registered_at TEXT")
    elif not any(row["name"] == "registered_at" for row in db.execute("PRAGMA table_info(users)")):
        db.execute("ALTER TABLE users ADD COLUMN registered_at TEXT")
    db.execute("INSERT INTO content VALUES (1, ?) ON CONFLICT (id) DO NOTHING", (json.dumps(EMPTY),))
    if not db.execute("SELECT 1 FROM initial_content WHERE id = 1").fetchone():
        seed = (ROOT / "seed-content.json").read_text(encoding="utf-8")
        db.execute("INSERT INTO initial_content VALUES (1, ?) ON CONFLICT (id) DO NOTHING", (seed,))


def checked_text(value, limit, minimum=0):
    require(isinstance(value, str) and minimum <= len(value.strip()) <= limit)
    return value.strip()


def user_fields(data):
    name = checked_text(data.get("username"), 32, 2)
    require("@" not in name)
    badge = checked_text(data.get("badge", "Sinefil"), 20)
    require(badge in BADGES)
    return name, badge


def password_hash(password, salt=None):
    salt = salt or secrets.token_hex(16)
    digest = hashlib.scrypt(password.encode(), salt=bytes.fromhex(salt), n=16384, r=8, p=1)
    return salt + "$" + digest.hex()


DUMMY_HASH = password_hash(secrets.token_hex(16))


def register(db, data, role="user"):
    name, badge = user_fields(data)
    email = checked_text(data.get("email"), 254, 3).lower()
    require(re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", email))
    password = data.get("password")
    require(isinstance(password, str) and 8 <= len(password) <= 128, 400, "authShortPass")
    uid = secrets.token_hex(16)
    try:
        db.execute("INSERT INTO users (id, username, name_key, email, password, role, badge, registered_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
                   (uid, name, name.casefold(), email, password_hash(password), role, badge, timestamp()))
    except DB_CONFLICTS:
        raise RequestError(409, "authUserExists") from None
    return uid


def auth_limit(ip):
    now = time.monotonic()
    with ATTEMPTS_LOCK:
        if len(ATTEMPTS) > 10000:
            expired = [key for key, (start, _) in ATTEMPTS.items() if now - start >= 60]
            for key in expired:
                del ATTEMPTS[key]
        start, count = ATTEMPTS.get(ip, (now, 0))
        if now - start >= 60:
            start, count = now, 0
        require(count < 10, 429, "tooManyAttempts")
        ATTEMPTS[ip] = (start, count + 1)


def read_content(db):
    return json.loads(db.execute("SELECT body FROM content WHERE id = 1").fetchone()["body"])


def visible_threads(threads, deleted_threads, deleted_entries):
    return [
        {**thread, "entries": [entry for entry in thread["entries"] if entry["id"] not in deleted_entries]}
        for thread in threads if thread["id"] not in deleted_threads
    ]


def redact_movie(movie):
    """Strip member-only movie details (cast, spoiler summary, watch order, universe links) for guests."""
    return {
        **movie,
        "cast": [],
        "keyCharacters": [],
        "spoilerSummary": {"tr": "", "en": ""},
        "universeImpact": {"tr": "", "en": ""},
        "watchOrderNote": {"tr": "", "en": ""},
        "detailsLocked": True,
    }


def snapshot(db, user):
    data = read_content(db)
    data["siteText"] = {"tr": {}, "en": {}}
    for row in db.execute("SELECT lang, text_key, value FROM site_text"):
        data["siteText"][row["lang"]][row["text_key"]] = row["value"]
    deleted_threads = set(data["deletedThreadIds"])
    deleted_entries = set(data["deletedEntryIds"])
    data["customThreads"] = visible_threads(data["customThreads"], deleted_threads, deleted_entries)
    data["customEntries"] = {
        tid: [entry for entry in entries if entry["id"] not in deleted_entries]
        for tid, entries in data["customEntries"].items() if tid not in deleted_threads
    }
    if not user:
        data["customMovies"] = [redact_movie(movie) for movie in data["customMovies"]]
        data["movieOverrides"] = {mid: redact_movie(movie) for mid, movie in data["movieOverrides"].items()}
    data["editorialPosts"] = [dict(row) for row in db.execute(
        "SELECT id, kind, title, event_date, description FROM editorial_posts ORDER BY event_date DESC, id"
    )]
    data["gallery"] = [dict(row) for row in db.execute(
        "SELECT id, title FROM gallery ORDER BY added_at DESC, id"
    )]
    data["sliderImages"] = [dict(row) for row in db.execute(
        "SELECT id, title, sort_order FROM home_slider ORDER BY sort_order ASC, added_at ASC, id ASC"
    )]
    data.update(user=None, watchlists={}, threadVotes={}, entryVotes={},
                totalThreadVotes={}, totalEntryVotes={})
    totals = {"thread": data["totalThreadVotes"], "entry": data["totalEntryVotes"]}
    for row in db.execute("SELECT kind, target, SUM(value) total FROM votes GROUP BY kind,target"):
        totals[row["kind"]][row["target"]] = row["total"]
    if user:
        uid = user["id"]
        data["user"] = {key: user[key] for key in ("id", "username", "email", "role", "badge")}
        order = "movie" if isinstance(db, PostgresDatabase) else "rowid"
        data["watchlists"][uid] = [r["movie"] for r in db.execute(
            f"SELECT movie FROM watchlist WHERE uid = ? ORDER BY {order}", (uid,))]
        own_votes = {"thread": data["threadVotes"], "entry": data["entryVotes"]}
        for row in db.execute("SELECT kind, target, value FROM votes WHERE uid = ?", (uid,)):
            own_votes[row["kind"]][row["target"]] = row["value"]
    return data


def timestamp():
    return datetime.now(timezone.utc).isoformat()


def identifiers(content):
    movies = (set(SEED["movieIds"]) | {m["id"] for m in content["customMovies"]}) - set(content["deletedMovieIds"])
    categories = set(SEED["categoryIds"]) | {c["id"] for c in content["customCategories"]}
    threads = (set(SEED["threadEntries"]) | {t["id"] for t in content["customThreads"]}) - set(content["deletedThreadIds"])
    entries = {eid for tid in threads for eid in SEED["threadEntries"].get(tid, [])}
    entries.update(e["id"] for t in content["customThreads"] if t["id"] in threads for e in t["entries"])
    entries.update(e["id"] for tid in threads for e in content["customEntries"].get(tid, []))
    return movies, categories, threads, entries - set(content["deletedEntryIds"])


def trailer_id(url):
    if not url:
        return ""
    try:
        parts = urlsplit(url)
        host = parts.hostname
    except ValueError:
        raise RequestError(400, "invalidTrailer") from None
    from urllib.parse import parse_qs
    video = ""
    if parts.scheme == "https" and host in {"youtu.be", "www.youtube.com", "youtube.com", "m.youtube.com"}:
        if host == "youtu.be":
            video = parts.path.strip("/")
        elif parts.path == "/watch":
            video = parse_qs(parts.query).get("v", [""])[0]
        elif parts.path.startswith("/embed/"):
            video = parts.path.removeprefix("/embed/")
    require(re.fullmatch(r"[A-Za-z0-9_-]{11}", video), 400, "invalidTrailer")
    return video


def localized(value, limit, minimum=0):
    require(isinstance(value, dict))
    return {lang: checked_text(value.get(lang, ""), limit, minimum) for lang in ("tr", "en")}


def string_list(value):
    require(isinstance(value, list) and len(value) <= 40)
    return [checked_text(item, 120, 1) for item in value]


def movie_data(payload, mid, categories):
    require(isinstance(payload, dict))
    category = payload.get("universe")
    require(isinstance(category, str) and category in categories)
    movie = {"id": mid, "title": checked_text(payload.get("title"), 160, 1), "universe": category}
    kind = payload.get("mediaType", "film")
    require(kind in ("film", "series"))
    movie["mediaType"] = kind
    if kind == "series":
        for field in ("seasons", "episodes"):
            number = payload.get(field)
            require(number is None or type(number) is int and 1 <= number <= 100000)
            movie[field] = number
        require(movie["seasons"] is None or movie["episodes"] is None or movie["episodes"] >= movie["seasons"])
    for key, low, high in (("year", 1888, 2200), ("duration", 1, 1000), ("rating", 1, 10)):
        value = payload.get(key)
        require(type(value) in (int, float) and low <= value <= high)
        movie[key] = value
    for key in ("director", "badge"):
        movie[key] = checked_text(payload.get(key, ""), 160)
    gradient = payload.get("gradient")
    require(gradient in SEED["gradients"])
    movie["gradient"] = gradient
    image = checked_text(payload.get("imageUrl", ""), 1500)
    require(not image or re.fullmatch(r"https?://[^\s<>()\\;\"']+", image))
    movie["imageUrl"] = image
    url = checked_text(payload.get("trailerUrl", ""), 1500)
    video = trailer_id(url)
    movie["trailerUrl"] = f"https://www.youtube.com/watch?v={video}" if video else ""
    movie["trailerId"] = video
    movie["moods"] = string_list(payload.get("moods"))
    movie["cast"] = string_list(payload.get("cast", []))
    movie["keyCharacters"] = string_list(payload.get("keyCharacters"))
    genres = payload.get("genres")
    require(isinstance(genres, dict))
    movie["genres"] = {lang: string_list(genres.get(lang)) for lang in ("tr", "en")}
    for key in ("tagline", "premise", "spoilerSummary", "universeImpact", "watchOrderNote", "whyWatch"):
        movie[key] = localized(payload.get(key), 10000, int(key in {"premise", "spoilerSummary"}))
    return movie


def category_data(item, cid):
    require(isinstance(item, dict))
    color = checked_text(item.get("color"), 7)
    require(re.fullmatch(r"#[a-fA-F0-9]{6}", color))
    return {
        "id": cid, "color": color, "name": localized(item.get("name"), 80, 1),
        "isSystem": False, "guideTab": item.get("guideTab") is True,
        "navbarTab": item.get("navbarTab") is True,
        "guideDescription": localized(item.get("guideDescription", {}), 2000),
    }


def checked_id(value):
    require(isinstance(value, str) and re.fullmatch(r"[a-zA-Z0-9_-]{1,100}", value))
    return value


def import_catalog(data, content):
    """Accept catalog fields from new backups and the original browser demo."""
    require({"customCategories", "customMovies", "movieOverrides", "deletedMovieIds"} <= data.keys())
    categories = data["customCategories"]
    movies = data.get("customMovies", [])
    overrides = data.get("movieOverrides", {})
    deleted = data.get("deletedMovieIds", [])
    require(isinstance(categories, list) and len(categories) <= 100)
    require(isinstance(movies, list) and len(movies) <= 1000)
    require(isinstance(overrides, dict) and set(overrides) <= set(SEED["movieIds"]))
    require(isinstance(deleted, list) and len(deleted) <= 2000)
    ids = set(SEED["categoryIds"])
    parsed_categories = []
    for item in categories:
        require(isinstance(item, dict))
        cid = checked_id(item.get("id"))
        require(cid not in ids)
        parsed_categories.append(category_data(item, cid))
        ids.add(cid)
    movie_ids = set(SEED["movieIds"])
    parsed_movies = []
    for item in movies:
        require(isinstance(item, dict))
        mid = checked_id(item.get("id"))
        require(mid not in movie_ids)
        parsed_movies.append(movie_data(item, mid, ids))
        movie_ids.add(mid)
    content.update(
        customCategories=parsed_categories, customMovies=parsed_movies,
        movieOverrides={mid: movie_data(item, mid, ids) for mid, item in overrides.items()},
        deletedMovieIds=[checked_id(mid) for mid in deleted],
    )


def make_entry(data, user):
    return {
        "id": "entry-" + secrets.token_hex(12), "author": user["username"],
        "badge": "Admin" if user["role"] == "admin" else user["badge"],
        "createdAt": timestamp(), "votes": 1, "isSpoiler": data.get("isSpoiler") is True,
        "text": checked_text(data.get("text"), 10000, 1),
    }


def decode_validated_image(data):
    mime = data.get("mime")
    encoded = data.get("image")
    require(isinstance(encoded, str) and len(encoded) <= 1_398_104)
    try:
        image = base64.b64decode(encoded, validate=True)
    except (binascii.Error, ValueError):
        raise RequestError(400, "invalidGalleryImage") from None
    valid = (
        (mime == "image/png" and image.startswith(b"\x89PNG\r\n\x1a\n"))
        or (mime == "image/jpeg" and image.startswith(b"\xff\xd8\xff"))
        or (mime == "image/webp" and image.startswith(b"RIFF") and image[8:12] == b"WEBP")
    )
    require(valid and len(image) <= 1_048_576, 400, "invalidGalleryImage")
    return mime, image


def normalize_slider_order(db, ordered_ids=None):
    if ordered_ids is None:
        ordered_ids = [
            row["id"] for row in db.execute(
                "SELECT id FROM home_slider ORDER BY sort_order ASC, added_at ASC, id ASC"
            )
        ]
    for index, slide_id in enumerate(ordered_ids):
        db.execute("UPDATE home_slider SET sort_order = ? WHERE id = ?", (index, slide_id))


def editor_action(db, action, data):
    if action == "updatePost":
        target = data.get("id") or "post-" + secrets.token_hex(12)
        checked_id(target)
        kind = data.get("kind")
        require(kind in ("news", "film", "series"))
        title = checked_text(data.get("title"), 160, 1)
        raw_date = checked_text(data.get("date"), 10, 10)
        event_date = date.fromisoformat(raw_date).isoformat()
        description = checked_text(data.get("description"), 2000)
        db.execute(
            "INSERT INTO editorial_posts VALUES (?, ?, ?, ?, ?) ON CONFLICT (id) "
            "DO UPDATE SET kind = excluded.kind, title = excluded.title, "
            "event_date = excluded.event_date, description = excluded.description",
            (target, kind, title, event_date, description),
        )
    elif action == "deletePost":
        db.execute("DELETE FROM editorial_posts WHERE id = ?", (checked_id(data.get("id")),))
    elif action == "deleteGallery":
        db.execute("DELETE FROM gallery WHERE id = ?", (checked_id(data.get("id")),))
    elif action == "addGallery":
        title = checked_text(data.get("title"), 160, 1)
        mime, image = decode_validated_image(data)
        db.execute("INSERT INTO gallery VALUES (?, ?, ?, ?, ?)",
                   ("image-" + secrets.token_hex(12), title, mime, image, timestamp()))
    elif action == "addSlider":
        title = checked_text(data.get("title", ""), 160)
        mime, image = decode_validated_image(data)
        next_order = db.execute("SELECT COALESCE(MAX(sort_order), -1) + 1 AS next_order FROM home_slider").fetchone()["next_order"]
        db.execute(
            "INSERT INTO home_slider (id, title, mime, image, sort_order, added_at) VALUES (?, ?, ?, ?, ?, ?)",
            ("slide-" + secrets.token_hex(12), title, mime, image, next_order, timestamp()),
        )
    elif action == "deleteSlider":
        db.execute("DELETE FROM home_slider WHERE id = ?", (checked_id(data.get("id")),))
        normalize_slider_order(db)
    elif action == "moveSlider":
        slide_id = checked_id(data.get("id"))
        direction = data.get("direction")
        require(direction in ("up", "down"))
        ids = [row["id"] for row in db.execute(
            "SELECT id FROM home_slider ORDER BY sort_order ASC, added_at ASC, id ASC"
        )]
        require(slide_id in ids, 404, "invalidData")
        idx = ids.index(slide_id)
        swap_idx = idx - 1 if direction == "up" else idx + 1
        if 0 <= swap_idx < len(ids):
            ids[idx], ids[swap_idx] = ids[swap_idx], ids[idx]
            normalize_slider_order(db, ids)


def mutate(db, user, action, data):
    require(user, 401, "authLoginRequired")
    if action in ADMIN_ACTIONS:
        require(user["role"] == "admin", 403, "adminOnlyWarning")
    if action == "siteText":
        lang = data.get("lang")
        key = data.get("key")
        require(lang in ("tr", "en") and isinstance(key, str) and len(key) <= 100)
        keys = re.findall(r"^    ([a-zA-Z][a-zA-Z0-9_]*):", (ROOT / "i18n.js").read_text(encoding="utf-8"), re.M)
        require(key in keys)
        if data.get("reset") is True:
            db.execute("DELETE FROM site_text WHERE lang = ? AND text_key = ?", (lang, key))
        else:
            value = checked_text(data.get("value"), 4000, 1)
            db.execute("INSERT INTO site_text VALUES (?, ?, ?) ON CONFLICT (lang, text_key) "
                       "DO UPDATE SET value = excluded.value", (lang, key, value))
        return {}
    if action in {"updatePost", "deletePost", "addGallery", "deleteGallery", "addSlider", "deleteSlider", "moveSlider"}:
        editor_action(db, action, data)
        return {}
    content = read_content(db)
    movies, categories, threads, entries = identifiers(content)
    target = data.get("id", "")
    if target != "":
        checked_id(target)
    result = {}

    if action == "watch":
        require(target in movies)
        if data.get("saved") is True:
            db.execute("INSERT INTO watchlist VALUES (?, ?) ON CONFLICT (uid, movie) DO NOTHING", (user["id"], target))
        else:
            db.execute("DELETE FROM watchlist WHERE uid = ? AND movie = ?", (user["id"], target))
    elif action in {"threadVote", "entryVote"}:
        kind = "thread" if action == "threadVote" else "entry"
        require(target in (threads if kind == "thread" else entries))
        value = data.get("value")
        require(type(value) is int and value in ({-1, 0, 1} if kind == "thread" else {0, 1}))
        if value:
            db.execute("INSERT INTO votes VALUES (?, ?, ?, ?) ON CONFLICT (uid, kind, target) DO UPDATE SET value = excluded.value", (user["id"], kind, target, value))
        else:
            db.execute("DELETE FROM votes WHERE uid = ? AND kind = ? AND target = ?", (user["id"], kind, target))
    elif action == "thread":
        title = checked_text(data.get("title"), 200, 1)
        category = checked_id(data.get("category"))
        movie = data.get("movieId")
        require(category in categories | {"recommendation", "theory"})
        require(movie is None or checked_id(movie) in movies)
        entry = make_entry(data, user)
        tid = "thread-" + secrets.token_hex(12)
        content["customThreads"].insert(0, {
            "id": tid, "category": category, "movieId": movie, "title": title,
            "isSpoiler": entry["isSpoiler"], "createdAt": entry["createdAt"],
            "votes": 1, "entries": [entry],
        })
        result["id"] = tid
    elif action == "entry":
        require(target in threads)
        content["customEntries"].setdefault(target, []).append(make_entry(data, user))
    elif action == "movie":
        require(not target or target in movies)
        mid = target or "movie-" + secrets.token_hex(12)
        movie = movie_data(data.get("movie"), mid, categories)
        if not target:
            content["customMovies"].insert(0, movie)
        elif mid in SEED["movieIds"]:
            content["movieOverrides"][mid] = movie
        else:
            content["customMovies"] = [movie if m["id"] == mid else m for m in content["customMovies"]]
    elif action == "deleteMovie":
        require(target in movies)
        content["deletedMovieIds"].append(target)
        content["customMovies"] = [m for m in content["customMovies"] if m["id"] != target]
        db.execute("DELETE FROM watchlist WHERE movie = ?", (target,))
    elif action == "category":
        if target:
            require(any(cat["id"] == target for cat in content["customCategories"]), 404)
            updated = category_data(data, target)
            content["customCategories"] = [
                updated if cat["id"] == target else cat for cat in content["customCategories"]
            ]
        else:
            cid = "cat-" + secrets.token_hex(12)
            content["customCategories"].append(category_data(data, cid))
    elif action == "deleteCategory":
        require(target in categories and target not in SEED["categoryIds"])
        movie_categories = dict(SEED["movieCategories"])
        movie_categories.update({m["id"]: m["universe"] for m in content["customMovies"]})
        movie_categories.update({mid: m["universe"] for mid, m in content["movieOverrides"].items()})
        require(all(movie_categories[mid] != target for mid in movies), 409, "catInUseWarn")
        content["customCategories"] = [c for c in content["customCategories"] if c["id"] != target]
    elif action == "pinThread":
        require(target in threads)
        pins = content["pinnedThreadIds"]
        if target in pins:
            pins.remove(target)
        else:
            pins.append(target)
    elif action == "deleteThread":
        require(target in threads)
        content["deletedThreadIds"].append(target)
    elif action == "deleteEntry":
        require(target in entries)
        content["deletedEntryIds"].append(target)
    elif action == "importCatalog":
        import_catalog(data, content)
        visible, _, _, _ = identifiers(content)
        for row in db.execute("SELECT DISTINCT movie FROM watchlist").fetchall():
            if row["movie"] not in visible:
                db.execute("DELETE FROM watchlist WHERE movie = ?", (row["movie"],))
    else:
        raise RequestError(404, "invalidData")
    db.execute("UPDATE content SET body = ? WHERE id = 1", (json.dumps(content),))
    return result


class Handler(BaseHTTPRequestHandler):
    def session_token(self):
        cookie = SimpleCookie()
        cookie.load(self.headers.get("Cookie", ""))
        value = cookie.get("sineverse_session")
        return hashlib.sha256(value.value.encode()).hexdigest() if value else ""

    def user(self, db):
        return db.execute(
            "SELECT users.* FROM sessions JOIN users ON users.id = sessions.uid "
            "WHERE token = ? AND expires > ?", (self.session_token(), int(time.time()))
        ).fetchone()

    def cookie_header(self, value, age):
        secure = "; Secure" if os.environ.get("SINEVERSE_SECURE_COOKIE") == "1" else ""
        return f"sineverse_session={value}; Path=/; Max-Age={age}; HttpOnly; SameSite=Lax{secure}"

    def new_session(self, db, uid):
        db.execute("DELETE FROM sessions WHERE expires <= ? OR token = ?",
                   (int(time.time()), self.session_token()))
        token = secrets.token_urlsafe(32)
        db.execute("INSERT INTO sessions VALUES (?, ?, ?)",
                   (hashlib.sha256(token.encode()).hexdigest(), uid, int(time.time()) + TTL))
        return self.cookie_header(token, TTL)

    def respond(self, status, body, mime="application/json", cookie=None):
        payload = json.dumps(body).encode() if mime == "application/json" else body
        self.send_response(status)
        self.send_header("Content-Type", mime if mime.startswith("image/") else mime + "; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Content-Security-Policy",
                         "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
                         "font-src 'self' https://fonts.gstatic.com; img-src 'self' https: http: data:; "
                         "frame-src https://www.youtube-nocookie.com; object-src 'none'; base-uri 'none'")
        if cookie:
            self.send_header("Set-Cookie", cookie)
        self.end_headers()
        self.wfile.write(payload)

    def host_allowed(self):
        configured = os.environ.get("SINEVERSE_ORIGIN")
        origin = urlsplit(configured) if configured else None
        hosts = {origin.netloc} if origin else {
            f"127.0.0.1:{self.server.server_port}", f"localhost:{self.server.server_port}"
        }
        return self.headers.get("Host") in hosts

    def do_GET(self):
        if not self.host_allowed():
            self.respond(403, {"error": "invalidData"})
            return
        path = urlsplit(self.path).path
        if path in PUBLIC:
            filename, mime = PUBLIC[path]
            self.respond(200, (ROOT / filename).read_bytes(), mime)
        elif (match := re.fullmatch(r"/(gallery/image|slider/slide)-[a-f0-9]{24}", path)):
            table = "gallery" if path.startswith("/gallery/") else "home_slider"
            db = database()
            try:
                row = db.execute(f"SELECT mime, image FROM {table} WHERE id = ?", (path.rsplit("/", 1)[1],)).fetchone()
                if row:
                    self.respond(200, bytes(row["image"]), row["mime"])
                else:
                    self.respond(404, {"error": "invalidData"})
            finally:
                db.close()
        elif path in {"/api/state", "/api/initial-content", "/api/admin/members"}:
            db = database()
            try:
                if not isinstance(db, PostgresDatabase):
                    db.execute("BEGIN")
                if path == "/api/admin/members":
                    user = self.user(db)
                    require(user, 401, "authLoginRequired")
                    require(user["role"] == "admin", 403, "adminOnlyWarning")
                    data = {"members": [dict(row) for row in db.execute(
                        "SELECT username, role, registered_at FROM users "
                        "ORDER BY CASE WHEN registered_at IS NULL THEN 1 ELSE 0 END, "
                        "registered_at DESC, name_key"
                    )]}
                elif path == "/api/state":
                    data = snapshot(db, self.user(db))
                else:
                    user = self.user(db)
                    data = json.loads(db.execute(
                        "SELECT body FROM initial_content WHERE id = 1"
                    ).fetchone()["body"])
                    if not user:
                        data["movies"] = [redact_movie(movie) for movie in data["movies"]]
                    content = read_content(db)
                    data["threads"] = visible_threads(
                        data["threads"], set(content["deletedThreadIds"]), set(content["deletedEntryIds"])
                    )
                self.respond(200, data)
            except RequestError as error:
                self.respond(error.status, {"error": error.key})
            finally:
                db.close()
        else:
            self.respond(404, {"error": "invalidData"})

    def do_POST(self):
        db = None
        try:
            require(self.host_allowed(), 403)
            origin = self.headers.get("Origin")
            host = self.headers.get("Host")
            expected_origin = os.environ.get("SINEVERSE_ORIGIN")
            if expected_origin:
                allowed = (expected_origin,)
            else:
                allowed = (f"http://{host}",)
            require(origin in allowed, 403, "invalidData")
            require(self.headers.get_content_type() == "application/json", 415)
            count = int(self.headers.get("Content-Length", "0"))
            require(0 < count <= 2_000_000, 413)
            data = json.loads(self.rfile.read(count))
            require(isinstance(data, dict))

            db = database()
            cookie = None
            path = urlsplit(self.path).path
            if path in {"/api/login", "/api/register"}:
                auth_limit(self.client_address[0])
            with db:
                begin_write(db)
                user = self.user(db)
                result = {}
                if path == "/api/register":
                    uid = register(db, data)
                    cookie = self.new_session(db, uid)
                    user = db.execute("SELECT * FROM users WHERE id = ?", (uid,)).fetchone()
                elif path == "/api/login":
                    ident = checked_text(data.get("ident"), 254, 1).casefold()
                    password = data.get("password")
                    require(isinstance(password, str) and len(password) <= 128, 401, "authInvalidCreds")
                    user = db.execute("SELECT * FROM users WHERE name_key = ? OR email = ?",
                                      (ident, ident)).fetchone()
                    saved = user["password"] if user else DUMMY_HASH
                    valid = secrets.compare_digest(saved, password_hash(password, saved.split("$")[0]))
                    require(user and valid, 401, "authInvalidCreds")
                    cookie = self.new_session(db, user["id"])
                elif path == "/api/logout":
                    db.execute("DELETE FROM sessions WHERE token = ?", (self.session_token(),))
                    user = None
                    cookie = self.cookie_header("", 0)
                elif path == "/api/password":
                    require(user, 401, "authLoginRequired")
                    current, new = data.get("current"), data.get("new")
                    require(isinstance(new, str) and 8 <= len(new) <= 128, 400, "authShortPass")
                    require(isinstance(current, str) and len(current) <= 128, 400, "wrongCurrentPassword")
                    saved = user["password"]
                    require(secrets.compare_digest(saved, password_hash(current, saved.split("$")[0])),
                            400, "wrongCurrentPassword")
                    require(current != new, 400, "samePassword")
                    db.execute("UPDATE users SET password = ? WHERE id = ?", (password_hash(new), user["id"]))
                    db.execute("DELETE FROM sessions WHERE uid = ?", (user["id"],))
                    cookie = self.new_session(db, user["id"])
                elif path == "/api/profile":
                    require(user, 401, "authLoginRequired")
                    name, badge = user_fields(data)
                    try:
                        db.execute("UPDATE users SET username = ?, name_key = ?, badge = ? WHERE id = ?",
                                   (name, name.casefold(), badge, user["id"]))
                    except DB_CONFLICTS:
                        raise RequestError(409, "authUserExists") from None
                    user = db.execute("SELECT * FROM users WHERE id = ?", (user["id"],)).fetchone()
                elif path.startswith("/api/action/"):
                    result = mutate(db, user, path.removeprefix("/api/action/"), data)
                else:
                    raise RequestError(404, "invalidData")
                result["state"] = snapshot(db, user)
            self.respond(HTTPStatus.OK, result, cookie=cookie)
        except RequestError as error:
            self.respond(error.status, {"error": error.key})
        except (UnicodeError, ValueError, TypeError):
            self.respond(400, {"error": "invalidData"})
        except DB_ERRORS:
            self.log_error("Database operation failed")
            self.respond(500, {"error": "serverError"})
        finally:
            if db is not None:
                db.close()


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("command", nargs="?", choices=("serve", "create-admin"), default="serve")
    parser.add_argument("--port", type=int, default=8765)
    args = parser.parse_args()
    db = database()
    try:
        with db:
            initialize(db)
            if args.command == "create-admin":
                username = input("Admin kullanıcı adı: ")
                email = input("Admin e-posta: ")
                password = getpass.getpass("Admin şifresi (en az 8 karakter): ")
                require(password == getpass.getpass("Şifreyi tekrar gir: "))
                register(db, {"username": username, "email": email, "password": password}, "admin")
                print("Admin hesabı oluşturuldu.")
                return
    except RequestError as error:
        parser.exit(1, f"Admin hesabı oluşturulamadı ({error.key}).\n")
    finally:
        db.close()
    with ThreadingHTTPServer(("127.0.0.1", args.port), Handler) as server:
        print(f"SineComic: http://127.0.0.1:{server.server_port}/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
