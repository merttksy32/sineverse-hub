"""ASGI entry point for the hosted SineEvren app."""
from contextlib import asynccontextmanager
from email.message import Message
from io import BytesIO
import logging
import os
from urllib.parse import urlsplit

from fastapi import FastAPI, Request
from starlette.concurrency import run_in_threadpool
from starlette.responses import JSONResponse, Response

import server


@asynccontextmanager
async def lifespan(app):
    origin = os.environ.get("SINEVERSE_ORIGIN") or os.environ.get("RENDER_EXTERNAL_URL", "")
    parsed = urlsplit(origin)
    if parsed.scheme != "https" or not parsed.hostname or parsed.path or parsed.query or parsed.fragment:
        raise RuntimeError("Set SINEVERSE_ORIGIN to the public HTTPS origin")
    if not os.environ.get("DATABASE_URL"):
        raise RuntimeError("Set DATABASE_URL to the hosted PostgreSQL connection string")
    os.environ["SINEVERSE_ORIGIN"] = origin
    os.environ["SINEVERSE_SECURE_COOKIE"] = "1"

    db = server.database()
    try:
        with db:
            server.begin_write(db)
            server.initialize(db)
            if not db.execute("SELECT 1 FROM users WHERE role = 'admin'").fetchone():
                names = ("SINEVERSE_ADMIN_USERNAME", "SINEVERSE_ADMIN_EMAIL", "SINEVERSE_ADMIN_PASSWORD")
                values = [os.environ.get(name, "") for name in names]
                if not all(values):
                    raise RuntimeError("Set all three SINEVERSE_ADMIN_* values for the first deploy")
                try:
                    server.register(db, dict(zip(("username", "email", "password"), values)), "admin")
                except server.RequestError as error:
                    raise RuntimeError(f"Admin setup failed: {error.key}") from None
    finally:
        db.close()
    yield


app = FastAPI(lifespan=lifespan, docs_url=None, redoc_url=None, openapi_url=None)


class WebRequest(server.Handler):
    """Reuse the existing HTTP routes and response headers under ASGI."""

    def __init__(self, request, body):
        self.path = request.url.path
        self.client_address = (request.client.host if request.client else "unknown",)
        self.rfile = BytesIO(body)
        self.wfile = BytesIO()
        self.headers = Message()
        for key in ("host", "origin", "cookie", "content-type"):
            if key in request.headers:
                self.headers[key] = request.headers[key]
        self.headers["Content-Length"] = str(len(body))
        self.response_headers = {}

    def send_response(self, status):
        self.status = status

    def send_header(self, name, value):
        self.response_headers[name] = value

    def end_headers(self):
        pass

    def log_error(self, message, *args):
        logging.getLogger(__name__).error(message, *args)

    def dispatch(self, method):
        if method == "POST":
            self.do_POST()
        else:
            self.do_GET()
        return Response(self.wfile.getvalue(), self.status, self.response_headers)


@app.get("/healthz")
def health():
    return {"status": "ok"}


@app.api_route("/{path:path}", methods=["GET", "POST"])
async def route(request: Request):
    body = bytearray()
    if request.method == "POST":
        async for chunk in request.stream():
            if len(body) + len(chunk) > 2_000_000:
                return JSONResponse({"error": "invalidData"}, status_code=413)
            body.extend(chunk)
    try:
        return await run_in_threadpool(WebRequest(request, body).dispatch, request.method)
    except server.DB_ERRORS:
        logging.getLogger(__name__).error("Database operation failed")
        return JSONResponse({"error": "serverError"}, status_code=503)
