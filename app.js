(function () {
  "use strict";

  const { POSTER_PRESETS, UNIVERSE_GUIDES, CHARACTERS } = window.APP_DATA;
  let initialContent = { categories: [], movies: [], threads: [] };
  const I18N = window.APP_I18N;
  const state = {
    lang: localStorage.getItem("sineverse_language") === "en" ? "en" : "tr",
    siteText: { tr: {}, en: {} },
    user: null, editorialPosts: [], gallery: [], sliderImages: [], watchlists: {}, customCategories: [], customMovies: [], movieOverrides: {},
    deletedMovieIds: [], customThreads: [], customEntries: {}, deletedThreadIds: [],
    deletedEntryIds: [], pinnedThreadIds: [], threadVotes: {}, entryVotes: {},
    totalThreadVotes: {}, totalEntryVotes: {}
  };
  let pending = false;
  const themeSelect = document.getElementById("themeSelect");
  function setTheme(value) {
    const theme = value === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    themeSelect.value = theme;
  }
  setTheme(localStorage.getItem("sinecomic_theme"));
  let mutationVersion = 0;

  let ui = {
    activeView: "discover",
    universeTab: "marvel",
    charUniverseFilter: "all",
    charAlignFilter: "all",
    charQuery: "",
    movieFilter: "all",
    movieSort: "rating",
    mediaTypeFilter: "all",
    forumCategory: "all",
    forumSort: "hot",
    activeThreadId: null,
    searchQuery: "",
    adminTab: "add",
    editingMovieId: null,
    adminCatalogQuery: "",
    sliderIndex: 0,
    pendingMovieAfterAuth: null
  };

  function getCurrentUser() {
    return state.user;
  }

  function startView() {
    switchView(getCurrentUser() ? "dashboard" : "home");
  }

  async function refreshInitialContent() {
    const response = await fetch("/api/initial-content", { cache: "no-store" });
    if (!response.ok) throw new Error("serverError");
    initialContent = await response.json();
  }

  async function refreshState() {
    if (pending) return;
    const version = mutationVersion;
    const wasLoggedIn = Boolean(state.user);
    const response = await fetch("/api/state", { cache: "no-store" });
    if (!response.ok) throw new Error("serverError");
    const data = await response.json();
    if (!pending && version === mutationVersion) {
      Object.assign(state, data);
      if (Boolean(state.user) !== wasLoggedIn) await refreshInitialContent();
    }
  }

  async function api(path, body = {}) {
    if (pending) return null;
    pending = true;
    mutationVersion += 1;
    const wasLoggedIn = Boolean(state.user);
    try {
      const response = await fetch("/api/" + path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const result = await response.json();
      if (!response.ok) {
        if (response.status === 401 && state.user) {
          state.user = null;
          await refreshInitialContent().catch(() => {});
          updateHeader();
          closeModal("profileModal");
          startView();
        }
        showToast(t(result.error || "serverError"));
        return null;
      }
      Object.assign(state, result.state);
      if (Boolean(state.user) !== wasLoggedIn) await refreshInitialContent();
      updateHeader();
      return result;
    } catch {
      showToast(t("serverError"));
      return null;
    } finally {
      pending = false;
    }
  }

  function action(name, body) {
    return api("action/" + name, body);
  }

  function isAdmin() {
    return getCurrentUser()?.role === "admin";
  }

  function requireAuth() {
    if (getCurrentUser()) return true;
    showToast(t("authLoginRequired"));
    openAuthModal("login");
    return false;
  }

  function getCurrentWatchlist() {
    const u = getCurrentUser();
    if (!u) return [];
    if (!Array.isArray(state.watchlists[u.id])) state.watchlists[u.id] = [];
    return state.watchlists[u.id];
  }

  function t(key) {
    return state.siteText[state.lang]?.[key] ?? ((I18N[state.lang] && I18N[state.lang][key]) || I18N.tr[key] || key);
  }

  function loc(val) {
    if (val == null) return "";
    if (typeof val === "string") return val;
    return val[state.lang] || val.tr || val.en || "";
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatEntriesLabel(count) {
    return `${count} ${count === 1 ? t("entrySingular") : t("entriesCount")}`;
  }

  function formatDate(iso) {
    try {
      return new Intl.DateTimeFormat(state.lang === "tr" ? "tr-TR" : "en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  }

  function showToast(msg) {
    const box = document.getElementById("toastBox");
    box.textContent = msg;
    box.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => box.classList.add("hidden"), 2600);
  }

  // ---------------- DYNAMIC DATA HELPERS ----------------
  function getAllCategories() {
    return [...initialContent.categories, ...state.customCategories];
  }

  function getCategoryMeta(catId) {
    const found = getAllCategories().find((c) => c.id === catId);
    if (found) return found;
    if (catId === "recommendation") {
      return { id: "recommendation", name: { tr: t("catRecommendation"), en: t("catRecommendation") }, color: "#f5b942" };
    }
    if (catId === "theory") {
      return { id: "theory", name: { tr: t("catTheory"), en: t("catTheory") }, color: "#a855f7" };
    }
    return { id: catId, name: { tr: catId, en: catId }, color: "#98a2b8" };
  }

  function getCategoryBadgeHtml(catId) {
    const meta = getCategoryMeta(catId);
    const label = esc(loc(meta.name));
    if (catId === "marvel") return `<span class="badge badge-marvel">${label}</span>`;
    if (catId === "dc") return `<span class="badge badge-dc">${label}</span>`;
    if (catId === "recommendation") return `<span class="badge badge-recommendation">${label}</span>`;
    const c = esc(meta.color || "#8b5cf6");
    return `<span class="badge" style="background:${c}26;color:${c};border:1px solid ${c}66">${label}</span>`;
  }

  function getAllMovies() {
    const deleted = new Set(state.deletedMovieIds);
    const seedMovies = initialContent.movies.filter((m) => !deleted.has(m.id)).map((m) =>
      state.movieOverrides[m.id] ? { ...m, ...state.movieOverrides[m.id] } : m
    );
    const custom = state.customMovies.filter((m) => !deleted.has(m.id));
    return [...custom, ...seedMovies];
  }

  function getPosterStyle(movie) {
    if (movie.imageUrl && /^https?:\/\//i.test(movie.imageUrl.trim())) {
      const safeUrl = movie.imageUrl.trim().replace(/["'()\s]/g, (ch) => encodeURIComponent(ch));
      return `background: linear-gradient(to top, rgba(8,10,16,0.94) 5%, rgba(8,10,16,0.35) 100%), url(${esc(safeUrl)})`;
    }
    return `background: ${esc(movie.gradient || POSTER_PRESETS[0].gradient)}`;
  }

  function getAllThreads() {
    const delThreads = new Set(state.deletedThreadIds);
    const delEntries = new Set(state.deletedEntryIds);
    const pinnedSet = new Set(state.pinnedThreadIds);

    const normalize = (th) => {
      const extra = state.customEntries[th.id] || [];
      const entries = [...th.entries, ...extra].filter((e) => !delEntries.has(e.id));
      return {
        ...th,
        entries,
        isPinned: pinnedSet.has(th.id),
        netVotes: th.votes + (state.totalThreadVotes[th.id] || 0)
      };
    };

    const seed = initialContent.threads.filter((th) => !delThreads.has(th.id)).map(normalize);
    const custom = state.customThreads.filter((th) => !delThreads.has(th.id)).map(normalize);
    return [...custom, ...seed];
  }

  // ---------------- DYNAMIC CONTROLS & I18N ----------------
  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.title = t("sitePageTitle");
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
    const slider = document.getElementById("homeSlider");
    if (slider) slider.setAttribute("aria-label", t("sliderRegionLabel"));
    const sliderPrev = document.getElementById("homeSliderPrev");
    if (sliderPrev) sliderPrev.setAttribute("aria-label", t("sliderPrev"));
    const sliderNext = document.getElementById("homeSliderNext");
    if (sliderNext) sliderNext.setAttribute("aria-label", t("sliderNext"));
    populateDynamicSelectors();
  }

  function populateDynamicSelectors() {
    const cats = getAllCategories();
    const nav = document.querySelector(".nav-links");
    const customLinks = state.customCategories.filter((category) => category.navbarTab);
    nav.querySelectorAll("[data-catalog-category]").forEach((button) => button.remove());
    for (const category of customLinks) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "nav-btn";
      button.dataset.view = "movies";
      button.dataset.catalogCategory = category.id;
      button.textContent = loc(category.name);
      nav.insertBefore(button, document.getElementById("adminNavBtn"));
    }
    updateActiveNav();


    // Smart Recommender universe select
    const quizUniv = document.getElementById("quizUniverseSelect");
    const prevQuizVal = quizUniv.value || "all";
    quizUniv.innerHTML =
      `<option value="all">${esc(t("universeAll"))}</option>` +
      cats.map((c) => `<option value="${esc(c.id)}">${esc(loc(c.name))}</option>`).join("");
    quizUniv.value = Array.from(quizUniv.options).some((o) => o.value === prevQuizVal) ? prevQuizVal : "all";

    // Movies filter pills
    const moviePills = document.getElementById("movieFilterPills");
    moviePills.innerHTML =
      `<button class="chip ${ui.movieFilter === "all" ? "active" : ""}" data-ufilter="all" type="button">${esc(t("filterAll"))}</button>` +
      cats
        .map((c) => {
          const isActive = ui.movieFilter === c.id;
          const style = isActive ? `background:${esc(c.color)}2b;color:#fff;border-color:${esc(c.color)}` : "";
          return `<button class="chip ${isActive ? "active" : ""}" style="${style}" data-ufilter="${esc(c.id)}" type="button">${esc(loc(c.name))}</button>`;
        })
        .join("") +
      `<button class="chip chip-gold ${ui.movieFilter === "saved" ? "active" : ""}" data-ufilter="saved" type="button">★ ${esc(t("filterSaved"))}</button>`;

    // Forum category pills
    const forumPills = document.getElementById("forumCategoryPills");
    const extraForumCats = [
      ...cats,
      { id: "recommendation", name: { tr: t("catRecommendation"), en: t("catRecommendation") }, color: "#f5b942" },
      { id: "theory", name: { tr: t("catTheory"), en: t("catTheory") }, color: "#a855f7" }
    ];
    forumPills.innerHTML =
      `<button class="chip ${ui.forumCategory === "all" ? "active" : ""}" data-fcat="all" type="button">${esc(t("catAll"))}</button>` +
      extraForumCats
        .map((c) => {
          const isActive = ui.forumCategory === c.id;
          const style = isActive ? `background:${esc(c.color)}2b;color:#fff;border-color:${esc(c.color)}` : "";
          return `<button class="chip ${isActive ? "active" : ""}" style="${style}" data-fcat="${esc(c.id)}" type="button">${esc(loc(c.name))}</button>`;
        })
        .join("");

    // New Topic modal category select
    const topicCatSel = document.getElementById("topicCategorySelect");
    if (topicCatSel) {
      const prev = topicCatSel.value;
      topicCatSel.innerHTML = extraForumCats
        .map((c) => `<option value="${esc(c.id)}">${esc(loc(c.name))}</option>`)
        .join("");
      if (prev && Array.from(topicCatSel.options).some((o) => o.value === prev)) {
        topicCatSel.value = prev;
      }
    }
  }

  function updateHeader() {
    const user = getCurrentUser();
    const wl = getCurrentWatchlist();
    document.getElementById("watchlistCountBadge").textContent = String(wl.length);
    document.getElementById("openAuthBtn").classList.toggle("hidden", Boolean(user));
    document.getElementById("openRegisterBtn").classList.toggle("hidden", Boolean(user));
    document.getElementById("passwordForm").classList.toggle("hidden", !user);
    document.getElementById("openProfileBtn").classList.toggle("hidden", !user);
    document.getElementById("adminNavBtn").classList.toggle("hidden", !isAdmin());
    if (!isAdmin()) document.getElementById("adminPanelContent").replaceChildren();

    if (user) {
      document.getElementById("headerUserName").textContent = user.username;
      document.getElementById("headerUserBadge").textContent =
        user.role === "admin" ? t("roleAdminBadge") : user.badge;
      document.getElementById("headerAvatar").textContent = (user.username[0] || "S").toUpperCase();
    }

    document.getElementById("statMoviesCount").textContent = String(getAllMovies().length);
    document.getElementById("statThreadsCount").textContent = String(getAllThreads().length);
  }

  function updateActiveNav() {
    const view = ui.activeView === "home" ? "discover" : ui.activeView;
    const nav = document.querySelector(".nav-links");
    const links = Array.from(nav.querySelectorAll("[data-view]"));
    const matching = links.find((button) => view === "movies" && (
      button.dataset.catalogCategory === ui.movieFilter || button.dataset.catalogType === ui.mediaTypeFilter
    ));
    for (const button of links) {
      const active = matching ? button === matching :
        button.dataset.view === view && !button.dataset.catalogCategory && !button.dataset.catalogType;
      button.classList.toggle("active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    }
  }

  function switchView(viewName) {
    if (viewName === "admin" && !isAdmin()) {
      showToast(t("adminOnlyWarning"));
      if (!getCurrentUser()) openAuthModal("login");
      return;
    }
    if (!getCurrentUser() && (viewName === "discover" || viewName === "dashboard")) {
      viewName = "home";
    }
    ui.activeView = viewName;
    document.querySelectorAll(".view").forEach((v) => {
      v.classList.toggle("active", v.id === `view-${viewName}`);
    });
    updateActiveNav();
    if (viewName === "forum" && ui.activeThreadId) {
      openThreadDetail(ui.activeThreadId);
    } else if (viewName === "forum") {
      renderForumList();
    } else if (viewName === "movies") {
      renderMoviesGrid();
    } else if (viewName === "universes") {
      renderUniverseGuide();
    } else if (viewName === "admin") {
      renderAdminView();
    } else if (viewName === "dashboard") {
      document.getElementById("dashboardGreeting").textContent = t("dashboardGreeting").replace("{name}", getCurrentUser().username);
      document.getElementById("dashboardAdmin").classList.toggle("hidden", !isAdmin());
    } else if (viewName === "home") {
      renderHomeSlider();
      renderHomeMovies();
    } else if (viewName === "updates") {
      renderUpdates();
    } else if (viewName === "gallery") {
      renderGallery();
    } else if (viewName === "discover") {
      renderDiscover();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------------- DISCOVER & SMART RECOMMENDER ----------------
  function renderDiscover() {
    runRecommender();

    const threads = getAllThreads()
      .slice()
      .sort((a, b) => Number(b.isPinned) - Number(a.isPinned) || b.netVotes - a.netVotes)
      .slice(0, 4);

    const trendEl = document.getElementById("discoverTrendingThreads");
    trendEl.innerHTML = threads
      .map((th) => {
        return `
          <div class="mini-item" data-open-thread="${esc(th.id)}">
            <div class="mini-item-main">
              <h4>${th.isPinned ? "📌 " : ""}${esc(loc(th.title))}</h4>
              <div class="mini-item-meta">
                ${getCategoryBadgeHtml(th.category)}
                <span>▲ ${th.netVotes}</span>
                <span>💬 ${esc(formatEntriesLabel(th.entries.length))}</span>
              </div>
            </div>
            <span>→</span>
          </div>
        `;
      })
      .join("");

    const topMovies = getAllMovies()
      .slice()
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4);

    const picksEl = document.getElementById("discoverTopPicks");
    picksEl.innerHTML = topMovies
      .map((m) => {
        return `
          <div class="mini-item" data-open-movie="${esc(m.id)}">
            <div class="mini-item-main">
              <h4>${esc(m.title)} (${m.year})</h4>
              <div class="mini-item-meta">
                ${getCategoryBadgeHtml(m.universe)}
                <span>★ ${Number(m.rating).toFixed(1)}</span>
                <span>${esc(mediaRuntime(m))}</span>
              </div>
            </div>
            <span>→</span>
          </div>
        `;
      })
      .join("");
  }

  function runRecommender() {
    const mood = document.getElementById("quizMoodSelect").value;
    const univ = document.getElementById("quizUniverseSelect").value;

    const scored = getAllMovies()
      .map((movie) => {
        let score = Number(movie.rating) * 8;
        if (univ !== "all") {
          if (movie.universe === univ) score += 35;
          else score -= 45;
        }
        if (mood !== "all") {
          if (Array.isArray(movie.moods) && movie.moods.includes(mood)) score += 30;
          else score -= 15;
        }
        const matchPct = Math.max(62, Math.min(99, Math.round(score * 0.72)));
        return { movie, score, matchPct };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    const grid = document.getElementById("recommenderResults");
    grid.innerHTML = scored
      .map(({ movie, matchPct }) => {
        return `
          <article class="rec-card">
            <div class="rec-banner" style="${getPosterStyle(movie)}">
              <span class="badge badge-gold">${esc(movie.badge || loc(getCategoryMeta(movie.universe).name))}</span>
              <span class="match-pill">${matchPct}% ${esc(t("matchScore"))}</span>
            </div>
            <div class="rec-body">
              <h3>${esc(movie.title)} <span class="muted">(${movie.year})</span></h3>
              <p class="muted" style="font-size:0.84rem">${esc(loc(movie.tagline))}</p>
              <div class="why-box">
                <strong>${esc(t("whyWatch"))}</strong><br/>
                ${esc(loc(movie.whyWatch) || loc(movie.premise))}
              </div>
              <div class="movie-card-actions" style="margin-top:auto">
                <button class="btn btn-ghost btn-sm" data-open-movie="${esc(movie.id)}" type="button">${esc(t("readSummaryBtn"))}</button>
                <button class="btn btn-secondary btn-sm" data-discuss-movie="${esc(movie.id)}" type="button">${esc(t("discussMovieBtn"))}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // ---------------- MARVEL & DC UNIVERSE GUIDES & CHARACTERS ----------------
  function getAlignmentBadgeHtml(align) {
    if (align === "villain") return `<span class="badge badge-marvel">${esc(t("charVillain"))}</span>`;
    if (align === "antihero") return `<span class="badge badge-gold">${esc(t("charAntihero"))}</span>`;
    return `<span class="badge badge-dc">${esc(t("charHero"))}</span>`;
  }

  function renderCharacterCardHtml(c) {
    const initials = c.name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    return `
      <article class="character-card" data-open-char="${esc(c.id)}">
        <div class="character-banner" style="background:${esc(c.gradient)}">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span class="character-crest">${esc(initials)}</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${getCategoryBadgeHtml(c.universe)}
              ${getAlignmentBadgeHtml(c.alignment)}
            </div>
          </div>
          <div>
            <h3 style="font-size:1.22rem;margin-bottom:2px">${esc(c.name)}</h3>
            <small style="color:rgba(255,255,255,0.85)">${esc(c.realName)} • ${esc(loc(c.role))}</small>
          </div>
        </div>
        <div class="character-body">
          <p class="muted" style="font-size:0.86rem;margin:0">${esc(loc(c.origin))}</p>
          <div class="character-quote">"${esc(loc(c.quote))}"</div>
          <div class="genre-row" style="margin-top:auto">
            ${loc(c.powers)
              .slice(0, 2)
              .map((p) => `<span class="genre-tag">${esc(p)}</span>`)
              .join("")}
          </div>
          <span class="link-btn" style="text-align:left;padding:0;font-size:0.82rem">${esc(t("charInspectBtn"))}</span>
        </div>
      </article>
    `;
  }

  function openCharacterModal(charId) {
    const c = CHARACTERS.find((item) => item.id === charId);
    if (!c) return;
    const allMovies = getAllMovies();
    const body = document.getElementById("characterModalBody");
    body.innerHTML = `
      <div class="modal-banner" style="background:${esc(c.gradient)}">
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          ${getCategoryBadgeHtml(c.universe)}
          ${getAlignmentBadgeHtml(c.alignment)}
        </div>
        <h2 style="font-size:1.75rem;margin-bottom:4px">${esc(c.name)}</h2>
        <p style="color:rgba(255,255,255,0.88);margin:0">${esc(t("charRealName"))} <strong>${esc(c.realName)}</strong> • ${esc(loc(c.role))}</p>
      </div>

      <div class="character-quote" style="margin-bottom:16px;font-size:0.95rem">"${esc(loc(c.quote))}"</div>

      <div class="modal-section">
        <h4>${esc(t("charOriginTitle"))}</h4>
        <p style="margin:0">${esc(loc(c.origin))}</p>
      </div>

      <div class="modal-section">
        <h4>${esc(t("charPowersTitle"))}</h4>
        <div class="genre-row">
          ${loc(c.powers)
            .map((p) => `<span class="genre-tag">⚡ ${esc(p)}</span>`)
            .join("")}
        </div>
      </div>

      <div class="modal-section" style="margin-bottom:0">
        <h4>${esc(t("charFilmsTitle"))}</h4>
        <div class="genre-row">
          ${c.notableFilms
            .map((ref) => {
              const linked = allMovies.find((m) => m.id === ref);
              return linked
                ? `<button class="chip active" data-open-movie="${esc(linked.id)}" type="button">🎬 ${esc(linked.title)}</button>`
                : `<span class="genre-tag">🎬 ${esc(ref)}</span>`;
            })
            .join("")}
        </div>
      </div>
    `;
    openModal("characterModal");
  }

  function renderUniverseGuide() {
    const container = document.getElementById("universeGuideContainer");
    const tabs = document.getElementById("universeTabButtons");
    const guideCategories = state.customCategories.filter((category) => category.guideTab);
    tabs.querySelectorAll("[data-custom-guide]").forEach((button) => button.remove());
    for (const category of guideCategories) {
      const button = document.createElement("button");
      button.className = "seg-btn";
      button.type = "button";
      button.dataset.utab = category.id;
      button.dataset.customGuide = "";
      button.textContent = loc(category.name);
      tabs.insertBefore(button, tabs.querySelector('[data-utab="characters"]'));
    }
    if (!Array.from(tabs.querySelectorAll("[data-utab]")).some((button) => button.dataset.utab === ui.universeTab)) {
      ui.universeTab = "marvel";
    }
    container.classList.toggle("marvel-guide-background", ui.universeTab === "marvel");
    document.querySelectorAll("#universeTabButtons .seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.utab === ui.universeTab);
    });

    if (ui.universeTab === "characters") {
      const q = ui.charQuery.trim().toLowerCase();
      const filteredChars = CHARACTERS.filter((c) => {
        if (ui.charUniverseFilter !== "all" && c.universe !== ui.charUniverseFilter) return false;
        if (ui.charAlignFilter !== "all" && c.alignment !== ui.charAlignFilter) return false;
        if (q) {
          const hay = `${c.name} ${c.realName} ${loc(c.role)} ${loc(c.origin)}`.toLowerCase();
          return hay.includes(q);
        }
        return true;
      });

      container.innerHTML = `
        <div class="toolbar">
          <div class="filter-pills">
            <button class="chip ${ui.charUniverseFilter === "all" ? "active" : ""}" data-char-univ="all" type="button">${esc(t("charFilterAll"))}</button>
            <button class="chip chip-marvel ${ui.charUniverseFilter === "marvel" ? "active" : ""}" data-char-univ="marvel" type="button">Marvel (${CHARACTERS.filter((c) => c.universe === "marvel").length})</button>
            <button class="chip chip-dc ${ui.charUniverseFilter === "dc" ? "active" : ""}" data-char-univ="dc" type="button">DC (${CHARACTERS.filter((c) => c.universe === "dc").length})</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <select id="charAlignSelect" class="select-input compact">
              <option value="all" ${ui.charAlignFilter === "all" ? "selected" : ""}>${esc(t("charAlignAll"))}</option>
              <option value="hero" ${ui.charAlignFilter === "hero" ? "selected" : ""}>${esc(t("charHero"))}</option>
              <option value="antihero" ${ui.charAlignFilter === "antihero" ? "selected" : ""}>${esc(t("charAntihero"))}</option>
              <option value="villain" ${ui.charAlignFilter === "villain" ? "selected" : ""}>${esc(t("charVillain"))}</option>
            </select>
            <input id="charSearchInput" type="search" class="select-input compact" value="${esc(ui.charQuery)}" placeholder="${esc(t("searchPlaceholder"))}" />
          </div>
        </div>
        <div class="chars-showcase-grid">
          ${filteredChars.map(renderCharacterCardHtml).join("")}
        </div>
      `;

      document.querySelectorAll("[data-char-univ]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ui.charUniverseFilter = btn.dataset.charUniv;
          renderUniverseGuide();
        });
      });
      document.getElementById("charAlignSelect").addEventListener("change", (e) => {
        ui.charAlignFilter = e.target.value;
        renderUniverseGuide();
      });
      document.getElementById("charSearchInput").addEventListener("input", (e) => {
        ui.charQuery = e.target.value;
        renderUniverseGuide();
      });
      return;
    }

    if (ui.universeTab === "compare") {
      const rows = UNIVERSE_GUIDES.comparison
        .map(
          (row) => `
            <tr>
              <td><strong>${esc(loc(row.aspect))}</strong></td>
              <td>${esc(loc(row.marvel))}</td>
              <td>${esc(loc(row.dc))}</td>
            </tr>
          `
        )
        .join("");

      container.innerHTML = `
        <table class="compare-table">
          <thead>
            <tr>
              <th>${state.lang === "tr" ? "Kriter" : "Aspect"}</th>
              <th style="color:#ff7a7d">Marvel (MCU)</th>
              <th style="color:#6ab0ff">DC (Elseworlds &amp; DCU)</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;
      return;
    }

    const key = ui.universeTab;
    const guide = UNIVERSE_GUIDES[key];
    const category = guideCategories.find((item) => item.id === key);
    if (category) {
      const movies = getAllMovies().filter((movie) => movie.universe === key);
      container.innerHTML = `
        <section class="panel">
          <h2>${esc(loc(category.name))}</h2>
          <p class="muted">${esc(loc(category.guideDescription))}</p>
          ${movies.length ? `<div class="home-movies">
            ${movies.map((movie) => `<button class="home-movie" type="button" style="${getPosterStyle(movie)}" data-open-movie="${esc(movie.id)}">
              <strong>${esc(movie.title)}</strong><small>${esc(mediaLabel(movie))} · ${esc(movie.year)}</small>
            </button>`).join("")}
          </div>` : `<p class="muted">${esc(t("guideCategoryEmpty"))}</p>`}
        </section>`;
      return;
    }

    container.innerHTML = `
      <div class="guide-hero ${key}">
        <span class="badge ${key === "marvel" ? "badge-marvel" : "badge-dc"}" style="margin-bottom:10px">${key.toUpperCase()}</span>
        <h2 style="font-size:1.65rem;margin-bottom:6px">${esc(loc(guide.title))}</h2>
        <p style="color:#d6deef;font-weight:500;margin-bottom:10px">${esc(loc(guide.tagline))}</p>
        <p class="muted" style="max-width:80ch;margin-bottom:0">${esc(loc(guide.overview))}</p>
      </div>

      <div class="guide-grid">
        <div class="panel" style="margin-bottom:0">
          <h3 style="margin-bottom:14px">${esc(t("phasesTitle"))}</h3>
          <div class="phase-list">
            ${guide.phases
              .map(
                (p) => `
                  <div class="phase-card">
                    <h4 style="margin-bottom:5px">${esc(p.name)}</h4>
                    <p class="muted" style="font-size:0.88rem;margin:0">${esc(loc(p.desc))}</p>
                  </div>
                `
              )
              .join("")}
          </div>
        </div>

        <div class="panel" style="margin-bottom:0">
          <h3 style="margin-bottom:14px">${esc(t("starterOrderTitle"))}</h3>
          <div class="order-list">
            ${loc(guide.starterOrder)
              .map((item) => `<div class="order-item">${esc(item)}</div>`)
              .join("")}
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-header" style="margin-bottom:14px">
          <h3>${esc(t("charactersTitle"))}</h3>
          <button class="link-btn" id="jumpAllCharsBtn" type="button">${esc(t("tabCharacters"))} →</button>
        </div>
        <div class="chars-showcase-grid">
          ${CHARACTERS.filter((c) => c.universe === key).map(renderCharacterCardHtml).join("")}
        </div>
      </div>
    `;

    document.getElementById("jumpAllCharsBtn").addEventListener("click", () => {
      ui.universeTab = "characters";
      ui.charUniverseFilter = key;
      renderUniverseGuide();
    });
  }

  // ---------------- MOVIES & SPOILER-SAFE SUMMARIES ----------------
  function mediaKind(item) {
    return item.mediaType === "series" ? "series" : "film";
  }

  function mediaLabel(item) {
    return t(mediaKind(item) === "series" ? "mediaSeries" : "mediaFilm");
  }

  function mediaRuntime(item) {
    if (mediaKind(item) === "film") return item.duration + " " + t("minutes");
    return [
      item.seasons && item.seasons + " " + t("mediaSeasons"),
      item.episodes && item.episodes + " " + t("mediaEpisodes"),
      item.duration + " " + t("mediaMinutesPerEpisode")
    ].filter(Boolean).join(" · ");
  }

  function renderMoviesGrid() {
    populateDynamicSelectors();
    document.getElementById("mediaTypeFilter").value = ui.mediaTypeFilter;

    const q = ui.searchQuery.trim().toLowerCase();
    const wl = getCurrentWatchlist();
    let list = getAllMovies().filter((m) => {
      if (ui.mediaTypeFilter !== "all" && mediaKind(m) !== ui.mediaTypeFilter) return false;
      if (ui.movieFilter === "saved" && !wl.includes(m.id)) return false;
      if (ui.movieFilter !== "all" && ui.movieFilter !== "saved" && m.universe !== ui.movieFilter) {
        return false;
      }
      if (q) {
        const hay = [
          m.title,
          m.director,
          loc(m.premise),
          loc(getCategoryMeta(m.universe).name),
          ...(m.keyCharacters || [])
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    list.sort((a, b) => (ui.movieSort === "year" ? b.year - a.year : b.rating - a.rating));

    const grid = document.getElementById("moviesGrid");
    if (!list.length) {
      grid.innerHTML = `<div class="panel"><p class="muted">${esc(t("noMoviesFound"))}</p></div>`;
      return;
    }

    grid.innerHTML = list
      .map((m) => {
        const isSaved = wl.includes(m.id);
        const genres = Array.isArray(loc(m.genres)) ? loc(m.genres) : [];
        return `
          <article class="movie-card">
            <div class="movie-poster" style="${getPosterStyle(m)}">
              <div class="poster-top">
                ${getCategoryBadgeHtml(m.universe)}
                <span class="rating-pill">★ ${Number(m.rating).toFixed(1)}</span>
              </div>
              <div class="poster-title-wrap">
                <h3>${esc(m.title)}</h3>
                <small>${esc(mediaLabel(m))} • ${m.year} • ${esc(mediaRuntime(m))} • ${esc(m.director)}</small>
              </div>
            </div>
            <div class="movie-card-body">
              <div class="genre-row">
                ${genres.map((g) => `<span class="genre-tag">${esc(g)}</span>`).join("")}
              </div>
              <p class="movie-premise">${esc(loc(m.premise))}</p>
              <div class="movie-card-actions">
                <button class="btn btn-primary btn-sm" data-open-movie="${esc(m.id)}" type="button">${esc(t("readSummaryBtn"))}</button>
                <button class="btn btn-ghost btn-sm" data-discuss-movie="${esc(m.id)}" type="button">💬 ${esc(t("discussMovieBtn"))}</button>
                <button class="btn ${isSaved ? "btn-gold" : "btn-ghost"} btn-sm" data-toggle-save="${esc(m.id)}" type="button">
                  ${isSaved ? "★ " + esc(t("savedBtn")) : "☆ " + esc(t("saveBtn"))}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function openMovieModal(movieId) {
    const m = getAllMovies().find((item) => item.id === movieId);
    if (!m) return;
    const isSaved = getCurrentWatchlist().includes(m.id);
    const isMember = Boolean(getCurrentUser()) && !m.detailsLocked;
    const genres = Array.isArray(loc(m.genres)) ? loc(m.genres) : [];
    const body = document.getElementById("movieModalBody");

    const memberDetailsHtml = isMember
      ? `
        <div class="modal-section spoiler-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px">
            <h4 style="margin:0;color:#fca5a5">⚠ ${esc(t("modalSpoilerTitle"))}</h4>
            <button class="btn btn-danger-outline btn-sm" id="toggleSpoilerSummaryBtn" type="button">${esc(t("modalSpoilerReveal"))}</button>
          </div>
          <p class="muted" id="spoilerWarnText" style="font-size:0.86rem;margin:0">${esc(t("modalSpoilerWarn"))}</p>
          <p id="spoilerFullText" class="hidden" style="margin-top:10px;margin-bottom:0">${esc(loc(m.spoilerSummary))}</p>
        </div>

        <div class="form-row">
          <div class="modal-section">
            <h4>${esc(t("modalUniverseImpact"))}</h4>
            <p style="font-size:0.88rem;margin:0">${esc(loc(m.universeImpact) || "-")}</p>
          </div>
          <div class="modal-section">
            <h4>${esc(t("modalWatchNote"))}</h4>
            <p style="font-size:0.88rem;margin:0">${esc(loc(m.watchOrderNote) || "-")}</p>
          </div>
        </div>

        <div class="modal-section">
          <h4>${esc(t("movieCast"))}</h4>
          ${
            m.cast?.length
              ? `<ul class="cast-list">${m.cast.map((person) => `<li>${esc(person)}</li>`).join("")}</ul>`
              : `<p class="muted" style="font-size:0.88rem;margin:0">${esc(t("noCastInfo"))}</p>`
          }
        </div>
        ${
          m.keyCharacters?.length
            ? `<div class="modal-section">
                 <h4>${esc(t("modalCharacters"))}</h4>
                 <div class="genre-row">
                   ${m.keyCharacters.map((c) => `<span class="genre-tag">${esc(c)}</span>`).join("")}
                 </div>
               </div>`
            : ""
        }
      `
      : `
        <div class="modal-section member-gate-box">
          <h4 style="margin:0">🔒 ${esc(t("movieDetailsLockedTitle"))}</h4>
          <p class="muted" style="font-size:0.88rem;margin:0">${esc(t("movieDetailsLockedDesc"))}</p>
          <button class="btn btn-primary" id="movieLoginDetailsBtn" type="button">${esc(t("movieLoginDetailsBtn"))}</button>
        </div>
      `;

    body.innerHTML = `
      <div class="modal-banner" style="${getPosterStyle(m)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap">
          ${getCategoryBadgeHtml(m.universe)}
          <span class="rating-pill">★ ${Number(m.rating).toFixed(1)} / 10</span>
        </div>
        <h2 style="font-size:1.7rem;margin-bottom:4px">${esc(m.title)} (${m.year})</h2>
        <p style="color:rgba(255,255,255,0.86);margin:0">${esc(mediaLabel(m))} • ${esc(m.director)} • ${esc(mediaRuntime(m))} ${loc(m.tagline) ? `• <em>"${esc(loc(m.tagline))}"</em>` : ""}</p>
      </div>

      ${
        genres.length
          ? `<div class="genre-row" style="margin-bottom:14px">${genres.map((g) => `<span class="genre-tag">${esc(g)}</span>`).join("")}</div>`
          : ""
      }

      <div class="modal-section">
        <h4>${esc(t("modalPremise"))}</h4>
        <p style="margin:0">${esc(loc(m.premise))}</p>
      </div>

      ${m.trailerId && /^[A-Za-z0-9_-]{11}$/.test(m.trailerId) ? `
        <div class="modal-section">
          <h4>${esc(t("trailer"))}</h4>
          <iframe class="movie-trailer" src="https://www.youtube-nocookie.com/embed/${m.trailerId}"
            title="${esc(t("trailer"))}" loading="lazy" allowfullscreen></iframe>
          <a class="link-btn" href="${esc(m.trailerUrl)}" target="_blank" rel="noopener noreferrer">YouTube</a>
        </div>` : ""}

      ${memberDetailsHtml}

      <div class="modal-footer split-footer">
        <button class="btn ${isSaved ? "btn-gold" : "btn-ghost"}" id="modalSaveToggleBtn" type="button">
          ${isSaved ? "★ " + esc(t("savedBtn")) : "☆ " + esc(t("saveBtn"))}
        </button>
        <button class="btn btn-primary" id="modalDiscussBtn" type="button">💬 ${esc(t("modalStartDiscussion"))}</button>
      </div>
    `;

    const spoilerBtn = document.getElementById("toggleSpoilerSummaryBtn");
    if (spoilerBtn) {
      spoilerBtn.addEventListener("click", (e) => {
        const full = document.getElementById("spoilerFullText");
        const warn = document.getElementById("spoilerWarnText");
        const isHidden = full.classList.contains("hidden");
        full.classList.toggle("hidden", !isHidden);
        warn.classList.toggle("hidden", isHidden);
        e.target.textContent = isHidden ? t("modalSpoilerHide") : t("modalSpoilerReveal");
      });
    }

    const loginDetailsBtn = document.getElementById("movieLoginDetailsBtn");
    if (loginDetailsBtn) {
      loginDetailsBtn.addEventListener("click", () => {
        ui.pendingMovieAfterAuth = m.id;
        closeModal("movieModal");
        openAuthModal("login", { preservePendingMovie: true });
      });
    }

    document.getElementById("modalSaveToggleBtn").addEventListener("click", async () => {
      if (await toggleWatchlist(m.id)) openMovieModal(m.id);
    });

    document.getElementById("modalDiscussBtn").addEventListener("click", () => {
      closeModal("movieModal");
      jumpToMovieDiscussion(m.id);
    });

    openModal("movieModal");
  }

  async function toggleWatchlist(movieId) {
    if (!requireAuth()) return false;
    const saved = !getCurrentWatchlist().includes(movieId);
    if (!(await action("watch", { id: movieId, saved }))) return false;
    showToast(t(saved ? "toastSaved" : "toastRemoved"));
    if (ui.activeView === "movies") renderMoviesGrid();
    return true;
  }

  function jumpToMovieDiscussion(movieId) {
    const matching = getAllThreads().find((th) => th.movieId === movieId);
    switchView("forum");
    if (matching) {
      openThreadDetail(matching.id);
    } else {
      openNewTopicModal(movieId);
    }
  }

  // ---------------- FORUM (REDDIT + EKSI HYBRID) ----------------
  function renderForumList() {
    ui.activeThreadId = null;
    populateDynamicSelectors();
    document.getElementById("forumListWrapper").classList.remove("hidden");
    document.getElementById("threadDetailWrapper").classList.add("hidden");

    const q = ui.searchQuery.trim().toLowerCase();
    let threads = getAllThreads().filter((th) => {
      if (ui.forumCategory !== "all" && th.category !== ui.forumCategory) return false;
      if (q) {
        const hay = [loc(th.title), ...th.entries.map((e) => `${e.author} ${loc(e.text)}`)]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    threads.sort((a, b) => {
      if (a.isPinned !== b.isPinned) return Number(b.isPinned) - Number(a.isPinned);
      if (ui.forumSort === "new") return new Date(b.createdAt) - new Date(a.createdAt);
      if (ui.forumSort === "replies") return b.entries.length - a.entries.length;
      return b.netVotes + b.entries.length * 2 - (a.netVotes + a.entries.length * 2);
    });

    const listEl = document.getElementById("threadsList");
    if (!threads.length) {
      listEl.innerHTML = `<div class="panel"><p class="muted">${esc(t("noThreadsFound"))}</p></div>`;
      return;
    }

    const allMovies = getAllMovies();
    listEl.innerHTML = threads
      .map((th) => {
        const myVote = state.threadVotes[th.id] || 0;
        const firstEntry = th.entries[0];
        const linkedMovie = th.movieId ? allMovies.find((m) => m.id === th.movieId) : null;
        return `
          <article class="thread-card ${th.isPinned ? "pinned" : ""}">
            <div class="vote-box">
              <button class="vote-btn ${myVote === 1 ? "voted-up" : ""}" data-vote-thread="${esc(th.id)}" data-dir="1" type="button" aria-label="Upvote">▲</button>
              <span class="vote-count">${th.netVotes}</span>
              <button class="vote-btn" data-vote-thread="${esc(th.id)}" data-dir="-1" type="button" aria-label="Downvote">▼</button>
            </div>
            <div class="thread-main">
              <div class="thread-meta-top">
                ${th.isPinned ? `<span class="badge badge-gold">📌 ${esc(t("pinnedBadge"))}</span>` : ""}
                ${getCategoryBadgeHtml(th.category)}
                ${th.isSpoiler ? `<span class="badge badge-spoiler">${esc(t("spoilerTag"))}</span>` : ""}
                ${linkedMovie ? `<span class="genre-tag">🎬 ${esc(linkedMovie.title)}</span>` : ""}
                <span>• ${esc(firstEntry ? firstEntry.author : "Anon")}</span>
                <span>• ${esc(formatDate(th.createdAt))}</span>
              </div>
              <button class="thread-title-btn" data-open-thread="${esc(th.id)}" type="button">${esc(loc(th.title))}</button>
              <p class="thread-preview">${esc(firstEntry ? loc(firstEntry.text).slice(0, 175) + (loc(firstEntry.text).length > 175 ? "..." : "") : "")}</p>
              <div class="thread-footer">
                <button class="link-btn" data-open-thread="${esc(th.id)}" type="button">💬 ${esc(formatEntriesLabel(th.entries.length))}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function openThreadDetail(threadId) {
    const th = getAllThreads().find((item) => item.id === threadId);
    if (!th) {
      renderForumList();
      return;
    }
    ui.activeThreadId = threadId;
    document.getElementById("forumListWrapper").classList.add("hidden");
    const detail = document.getElementById("threadDetailWrapper");
    detail.classList.remove("hidden");

    const linkedMovie = th.movieId ? getAllMovies().find((m) => m.id === th.movieId) : null;
    const myVote = state.threadVotes[th.id] || 0;

    detail.innerHTML = `
      <div style="margin-bottom:14px">
        <button class="btn btn-ghost btn-sm" id="backToForumBtn" type="button">${esc(t("backToForum"))}</button>
      </div>

      <div class="thread-detail-header">
        <div class="thread-meta-top" style="margin-bottom:10px">
          ${th.isPinned ? `<span class="badge badge-gold">📌 ${esc(t("pinnedBadge"))}</span>` : ""}
          ${getCategoryBadgeHtml(th.category)}
          ${th.isSpoiler ? `<span class="badge badge-spoiler">${esc(t("spoilerTag"))}</span>` : ""}
          ${linkedMovie ? `<button class="chip" data-open-movie="${esc(linkedMovie.id)}" type="button">🎬 ${esc(t("linkedMoviePrefix"))} ${esc(linkedMovie.title)}</button>` : ""}
          <span>${esc(formatDate(th.createdAt))}</span>
        </div>
        <h2 style="font-size:1.55rem;margin-bottom:12px">${esc(loc(th.title))}</h2>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px">
          <button class="btn btn-ghost btn-sm ${myVote === 1 ? "voted-up" : ""}" data-vote-thread="${esc(th.id)}" data-dir="1" type="button">▲ ${th.netVotes}</button>
          <span class="muted" style="font-size:0.86rem">💬 ${esc(formatEntriesLabel(th.entries.length))}</span>
          ${forumDeleteButton("thread", th.id)}
        </div>
      </div>

      <div class="entries-stack">
        ${th.entries
          .map((entry, idx) => {
            const entryBonus = state.entryVotes[entry.id] || 0;
            const totalEntryVotes = (entry.votes || 0) + (state.totalEntryVotes[entry.id] || 0);
            const bodyHtml = entry.isSpoiler
              ? `<div class="spoiler-shield locked" data-unlock-spoiler="true">
                   <span class="spoiler-overlay-hint">⚠ ${esc(t("spoilerBlurNote"))}</span>
                   <div class="entry-body spoiler-text">${esc(loc(entry.text))}</div>
                 </div>`
              : `<div class="entry-body">${esc(loc(entry.text))}</div>`;

            return `
              <article class="entry-card">
                <div class="entry-header">
                  <div>
                    <span class="entry-number">#${idx + 1}</span>
                    <span class="entry-author">${esc(entry.author)}</span>
                    <span class="badge ${entry.badge === "Team Marvel" ? "badge-marvel" : entry.badge === "Team DC" ? "badge-dc" : "badge-gold"}" style="margin-left:6px">${esc(entry.badge || "Sinefil")}</span>
                  </div>
                  <span class="muted">${esc(formatDate(entry.createdAt))}</span>
                </div>
                ${bodyHtml}
                <div class="entry-footer">
                  <button class="btn btn-ghost btn-sm ${entryBonus === 1 ? "voted-up" : ""}" data-vote-entry="${esc(entry.id)}" type="button">
                    👍 ${totalEntryVotes}
                  </button>
                  ${forumDeleteButton("entry", entry.id)}
                </div>
              </article>
            `;
          })
          .join("")}
      </div>

      <div class="panel">
        <h3 style="margin-bottom:10px">${esc(t("addEntryTitle"))}</h3>
        <form id="addEntryForm" class="stack-form">
          <textarea id="newEntryTextarea" rows="3" required placeholder="${esc(t("addEntryPlaceholder"))}"></textarea>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
            <label class="checkbox-row">
              <input type="checkbox" id="newEntrySpoilerCheck" />
              <span>${esc(t("markSpoilerLabel"))}</span>
            </label>
            <button class="btn btn-primary" type="submit">${esc(t("submitEntryBtn"))}</button>
          </div>
        </form>
      </div>
    `;

    document.getElementById("backToForumBtn").addEventListener("click", renderForumList);
    document.getElementById("addEntryForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!requireAuth()) return;
      const text = document.getElementById("newEntryTextarea").value.trim();
      if (!text) {
        showToast(t("validationEntry"));
        return;
      }
      const isSpoiler = document.getElementById("newEntrySpoilerCheck").checked;
      if (!(await action("entry", { id: threadId, text, isSpoiler }))) return;
      showToast(t("toastEntryAdded"));
      openThreadDetail(threadId);
    });
  }

  async function voteThread(threadId, dir) {
    if (!requireAuth()) return;
    const value = state.threadVotes[threadId] === dir ? 0 : dir;
    if (await action("threadVote", { id: threadId, value })) switchView(ui.activeView);
  }

  async function voteEntry(entryId) {
    if (!requireAuth()) return;
    const value = state.entryVotes[entryId] === 1 ? 0 : 1;
    if (await action("entryVote", { id: entryId, value })) switchView(ui.activeView);
  }

  // ---------------- ADMIN MANAGEMENT HUB (ADMIN ONLY) ----------------
  async function renderAdminMembers(container) {
    container.innerHTML = `<p class="panel muted" role="status">${esc(t("startupStatus"))}</p>`;
    const loading = container.firstElementChild;
    try {
      const response = await fetch("/api/admin/members", { cache: "no-store" });
      const data = await response.json();
      if (!loading.isConnected || ui.activeView !== "admin") return;
      if (!response.ok) {
        loading.textContent = t(data.error || "serverError");
        return;
      }
      container.innerHTML = `
        <div class="panel">
          <h3>${esc(t("adminTabMembers"))} (${data.members.length})</h3>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr>
                <th scope="col">${esc(t("memberName"))}</th>
                <th scope="col">${esc(t("memberRole"))}</th>
                <th scope="col">${esc(t("memberJoined"))}</th>
              </tr></thead>
              <tbody>${data.members.map((member) => `
                <tr>
                  <td>${esc(member.username)}</td>
                  <td>${esc(t(member.role === "admin" ? "roleAdminBadge" : "roleMemberBadge"))}</td>
                  <td>${esc(member.registered_at ? formatDate(member.registered_at) : t("memberUnknownDate"))}</td>
                </tr>`).join("")}</tbody>
            </table>
          </div>
        </div>`;
    } catch {
      if (loading.isConnected) loading.textContent = t("serverError");
    }
  }

  function forumDeleteButton(kind, id) {
    if (!isAdmin()) return "";
    const label = kind === "thread" ? "forumDeleteThread" : "forumDeleteEntry";
    return `<button class="btn btn-danger-outline btn-sm" data-adm-del-${kind}="${esc(id)}" type="button">${esc(t(label))}</button>`;
  }

  function updateHomeSliderPosition() {
    const slides = state.sliderImages || [];
    const track = document.getElementById("homeSliderTrack");
    if (!track || !slides.length) return;
    ui.sliderIndex = ((ui.sliderIndex % slides.length) + slides.length) % slides.length;
    track.style.transform = `translateX(-${ui.sliderIndex * 100}%)`;
    document.querySelectorAll("#homeSliderDots .home-slider-dot").forEach((dot, idx) => {
      const active = idx === ui.sliderIndex;
      dot.classList.toggle("active", active);
      dot.setAttribute("aria-pressed", String(active));
    });
  }

  function stepHomeSlider(delta) {
    const slides = state.sliderImages || [];
    if (slides.length < 2) return;
    ui.sliderIndex += delta;
    updateHomeSliderPosition();
  }

  function renderHomeSlider() {
    const wrap = document.getElementById("homeSliderWrap");
    const track = document.getElementById("homeSliderTrack");
    const dots = document.getElementById("homeSliderDots");
    const prevBtn = document.getElementById("homeSliderPrev");
    const nextBtn = document.getElementById("homeSliderNext");
    const slides = state.sliderImages || [];

    if (!slides.length) {
      wrap.classList.add("hidden");
      track.replaceChildren();
      dots.replaceChildren();
      ui.sliderIndex = 0;
      return;
    }

    wrap.classList.remove("hidden");
    if (ui.sliderIndex >= slides.length) ui.sliderIndex = 0;

    track.innerHTML = slides.map((slide) => `
      <div class="home-slide">
        <img src="/slider/${esc(slide.id)}" alt="${esc(slide.title || t("sliderDefaultAlt"))}" />
        ${slide.title ? `<div class="home-slide-caption">${esc(slide.title)}</div>` : ""}
      </div>`).join("");

    const multiple = slides.length > 1;
    prevBtn.classList.toggle("hidden", !multiple);
    nextBtn.classList.toggle("hidden", !multiple);
    dots.classList.toggle("hidden", !multiple);
    dots.innerHTML = multiple
      ? slides.map((slide, idx) => `
          <button class="home-slider-dot ${idx === ui.sliderIndex ? "active" : ""}"
            type="button" data-slider-dot="${idx}"
            aria-label="${esc((slide.title || t("sliderDefaultAlt")) + " (" + (idx + 1) + "/" + slides.length + ")")}"></button>`).join("")
      : "";
    updateHomeSliderPosition();
  }

  function renderHomeMovies() {
    const movies = getAllMovies().slice(0, 3);
    document.getElementById("homeMoviePicks").innerHTML = movies.map((movie) => `
      <button class="home-movie" type="button" data-open-movie="${esc(movie.id)}" style="${getPosterStyle(movie)}">
        <small>${esc(mediaLabel(movie))} · ${esc(movie.year)}</small>
        <strong>${esc(movie.title)}</strong>
      </button>`).join("");
  }

  function calendarLabel(value) {
    return new Intl.DateTimeFormat(state.lang, { dateStyle: "medium", timeZone: "UTC" })
      .format(new Date(value + "T00:00:00Z"));
  }

  function renderUpdates() {
    const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" });
    const items = state.editorialPosts;
    const groups = [
      ["updatesUpcoming", items.filter((post) => post.kind !== "news" && post.event_date > today).reverse()],
      ["updatesReleased", items.filter((post) => post.kind !== "news" && post.event_date <= today)],
      ["updatesNews", items.filter((post) => post.kind === "news" && post.event_date <= today)]
    ];
    document.getElementById("updatesContent").innerHTML = groups.map(([heading, posts]) => `
      <section class="editorial-group">
        <h2>${esc(t(heading))}</h2>
        ${posts.length ? `<div class="editorial-grid">${posts.map((post) => `
          <article class="panel editorial-card">
            <small class="muted">${esc(t("editorKind_" + post.kind))} · ${esc(calendarLabel(post.event_date))}</small>
            <h3>${esc(post.title)}</h3>
            ${post.description ? `<p>${esc(post.description)}</p>` : ""}
          </article>`).join("")}</div>` : `<p class="muted">${esc(t("editorEmpty"))}</p>`}
      </section>`).join("");
  }

  function renderGallery() {
    document.getElementById("galleryContent").innerHTML = state.gallery.length ? state.gallery.map((image) => `
      <figure class="panel gallery-photo">
        <img loading="lazy" src="/gallery/${esc(image.id)}" alt="${esc(image.title)}" />
        <figcaption>${esc(image.title)}</figcaption>
      </figure>`).join("") : `<p class="muted">${esc(t("galleryEmpty"))}</p>`;
  }

  function uploadImageFromInput(fileInput, actionName, extraFields, onSuccess) {
    const file = fileInput.files[0];
    if (!file || file.size > 1048576) {
      showToast(t("invalidGalleryImage"));
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      const image = String(reader.result).split(",", 2)[1];
      if (await action(actionName, { ...extraFields, mime: file.type, image })) onSuccess();
    };
    reader.onerror = () => showToast(t("invalidGalleryImage"));
    reader.readAsDataURL(file);
  }

  function renderContentEditor(container, post = null) {
    const slides = state.sliderImages || [];
    container.innerHTML = `
      <div class="editorial-grid">
        <section class="panel">
          <h3>${esc(t("navUpdates"))}</h3>
          <form id="editorPostForm" class="stack-form">
            <label for="editorTitle">${esc(t("editorTitle"))}</label>
            <input id="editorTitle" type="text" value="${esc(post?.title || "")}" maxlength="160" required />
            <label for="editorKind">${esc(t("editorKind"))}</label>
            <select class="select-input" id="editorKind">
              ${["news", "film", "series"].map((kind) => `<option value="${kind}" ${post?.kind === kind ? "selected" : ""}>${esc(t("editorKind_" + kind))}</option>`).join("")}
            </select>
            <label for="editorDate">${esc(t("editorDate"))}</label>
            <input id="editorDate" type="date" class="select-input" value="${esc(post?.event_date || "")}" required />
            <label for="editorDescription">${esc(t("editorDescription"))}</label>
            <textarea id="editorDescription" rows="3" maxlength="2000">${esc(post?.description || "")}</textarea>
            <div class="start-actions">
              <button type="submit" class="btn btn-primary">${esc(t("saveProfileBtn"))}</button>
              ${post ? `<button type="button" class="btn btn-ghost" id="editorCancel">${esc(t("adminCancelEdit"))}</button>` : ""}
            </div>
          </form>
          <ul class="editorial-list">
          ${state.editorialPosts.map((item) => `<li><span>${esc(item.title)}</span>
            <button type="button" class="btn btn-ghost btn-sm" data-editor-edit="${esc(item.id)}">${esc(t("editBtn"))}</button>
            <button type="button" class="btn btn-danger-outline btn-sm" data-editor-delete="${esc(item.id)}">${esc(t("deleteBtn"))}</button>
          </li>`).join("")}
          </ul>
        </section>
        <section class="panel">
          <h3>${esc(t("navGallery"))}</h3>
          <form id="editorGalleryForm" class="stack-form">
            <label for="galleryTitle">${esc(t("editorTitle"))}</label>
            <input type="text" id="galleryTitle" maxlength="160" required />
            <label for="galleryFile">${esc(t("galleryFileLabel"))}</label>
            <input type="file" id="galleryFile" accept="image/jpeg,image/png,image/webp" required />
            <button type="submit" class="btn btn-primary">${esc(t("galleryAdd"))}</button>
          </form>
          <ul class="editorial-list">
            ${state.gallery.map((item) => `<li><span>${esc(item.title)}</span>
              <button type="button" class="btn btn-danger-outline btn-sm" data-gallery-delete="${esc(item.id)}">${esc(t("deleteBtn"))}</button>
            </li>`).join("")}
          </ul>
        </section>
        <section class="panel">
          <h3>${esc(t("sliderAdminTitle"))}</h3>
          <form id="editorSliderForm" class="stack-form">
            <label for="sliderTitle">${esc(t("sliderTitleLabel"))}</label>
            <input type="text" id="sliderTitle" maxlength="160" />
            <label for="sliderFile">${esc(t("galleryFileLabel"))}</label>
            <input type="file" id="sliderFile" accept="image/jpeg,image/png,image/webp" required />
            <button type="submit" class="btn btn-primary">${esc(t("sliderAdd"))}</button>
          </form>
          ${slides.length ? `<ul class="editorial-list">
            ${slides.map((item, idx) => `<li>
              <img class="slider-admin-thumb" src="/slider/${esc(item.id)}" alt="${esc(item.title || t("sliderDefaultAlt"))}" />
              <span>#${idx + 1} · ${esc(item.title || t("sliderUntitled"))}</span>
              <div class="slider-admin-actions">
                <button type="button" class="btn btn-ghost btn-sm" data-slider-move="up" data-slider-id="${esc(item.id)}" aria-label="${esc(t("sliderMoveUp"))}" title="${esc(t("sliderMoveUp"))}" ${idx === 0 ? "disabled" : ""}>↑</button>
                <button type="button" class="btn btn-ghost btn-sm" data-slider-move="down" data-slider-id="${esc(item.id)}" aria-label="${esc(t("sliderMoveDown"))}" title="${esc(t("sliderMoveDown"))}" ${idx === slides.length - 1 ? "disabled" : ""}>↓</button>
                <button type="button" class="btn btn-danger-outline btn-sm" data-slider-delete="${esc(item.id)}">${esc(t("deleteBtn"))}</button>
              </div>
            </li>`).join("")}
          </ul>` : `<p class="muted" style="margin-top:14px">${esc(t("sliderEmpty"))}</p>`}
        </section>
      </div>`;
    const refreshEditor = () => {
      if (ui.activeView === "admin" && ui.adminTab === "editor") renderContentEditor(container);
    };
    container.querySelector("#editorCancel")?.addEventListener("click", refreshEditor);
    container.querySelector("#editorPostForm").addEventListener("submit", async (event) => {
      event.preventDefault();
      const values = {
        id: post?.id,
        title: container.querySelector("#editorTitle").value,
        kind: container.querySelector("#editorKind").value,
        date: container.querySelector("#editorDate").value,
        description: container.querySelector("#editorDescription").value
      };
      if (await action("updatePost", values)) refreshEditor();
    });
    container.querySelector("#editorGalleryForm").addEventListener("submit", (event) => {
      event.preventDefault();
      uploadImageFromInput(
        container.querySelector("#galleryFile"),
        "addGallery",
        { title: container.querySelector("#galleryTitle").value },
        refreshEditor
      );
    });
    container.querySelector("#editorSliderForm").addEventListener("submit", (event) => {
      event.preventDefault();
      uploadImageFromInput(
        container.querySelector("#sliderFile"),
        "addSlider",
        { title: container.querySelector("#sliderTitle").value },
        () => {
          showToast(t("toastSliderAdded"));
          refreshEditor();
        }
      );
    });
    container.querySelectorAll("[data-slider-move]").forEach((button) => {
      button.addEventListener("click", async () => {
        if (await action("moveSlider", { id: button.dataset.sliderId, direction: button.dataset.sliderMove })) {
          showToast(t("toastSliderReordered"));
          refreshEditor();
        }
      });
    });
    container.querySelectorAll("[data-editor-edit]").forEach((button) => {
      button.addEventListener("click", () => renderContentEditor(container,
        state.editorialPosts.find((item) => item.id === button.dataset.editorEdit)));
    });
    container.querySelectorAll("[data-editor-delete], [data-gallery-delete], [data-slider-delete]").forEach((button) => {
      button.addEventListener("click", async () => {
        if (!window.confirm(t("editorConfirmDelete"))) return;
        const sliderId = button.dataset.sliderDelete;
        const galleryId = button.dataset.galleryDelete;
        const actionName = sliderId ? "deleteSlider" : galleryId ? "deleteGallery" : "deletePost";
        const id = sliderId || galleryId || button.dataset.editorDelete;
        if (await action(actionName, { id })) {
          if (sliderId) showToast(t("toastSliderDeleted"));
          refreshEditor();
        }
      });
    });
  }

  function renderSiteTexts(container) {
    container.innerHTML = `
      <section class="panel">
        <h2>${esc(t("siteTextTitle"))}</h2>
        <form class="stack-form" id="siteTextForm">
          <label for="siteTextLanguage">${esc(t("labelLanguage"))}</label>
          <select id="siteTextLanguage" class="select-input"><option value="tr">Türkçe</option><option value="en">English</option></select>
          <label for="siteTextScope">${esc(t("siteTextScope"))}</label>
          <select id="siteTextScope" class="select-input">
            <option value="all">${esc(t("siteTextAll"))}</option>
            <option value="navbar">${esc(t("siteTextNavbar"))}</option>
            <option value="buttons">${esc(t("siteTextButtons"))}</option>
          </select>
          <label for="siteTextSearch">${esc(t("siteTextSearch"))}</label>
          <input id="siteTextSearch" type="text">
          <label for="siteTextKey">${esc(t("siteTextChoose"))}</label>
          <select id="siteTextKey" class="select-input" size="8"></select>
          <label for="siteTextValue">${esc(t("siteTextValue"))}</label>
          <textarea id="siteTextValue" rows="4" maxlength="4000" required></textarea>
          <small id="siteTextDefault" class="muted"></small>
          <div class="start-actions">
            <button class="btn btn-primary" type="submit">${esc(t("saveProfileBtn"))}</button>
            <button class="btn btn-ghost" type="button" id="siteTextReset">${esc(t("siteTextReset"))}</button>
          </div>
        </form>
      </section>`;
    const form = container.querySelector("#siteTextForm");
    const lang = form.querySelector("#siteTextLanguage");
    const search = form.querySelector("#siteTextSearch");
    const scope = form.querySelector("#siteTextScope");
    const navbarKeys = new Set(Array.from(document.querySelectorAll(".topbar [data-i18n]"), el => el.dataset.i18n));
    const buttonKeys = new Set(Array.from(document.querySelectorAll("button[data-i18n], button [data-i18n]"), el => el.dataset.i18n));
    scope.value = ui.textScope || "all";
    const keys = form.querySelector("#siteTextKey");
    const value = form.querySelector("#siteTextValue");
    const reset = form.querySelector("#siteTextReset");
    const submit = form.querySelector('[type="submit"]');
    lang.value = ui.textLang || state.lang;
    search.value = ui.textSearch || "";

    function selectKey() {
      const key = keys.value;
      ui.textKey = key;
      const original = I18N[lang.value][key] || I18N.tr[key] || I18N.en[key] || "";
      const custom = state.siteText[lang.value][key];
      value.value = custom ?? original;
      value.disabled = submit.disabled = !key;
      reset.disabled = custom === undefined;
      form.querySelector("#siteTextDefault").textContent = key ? t("siteTextDefault") + " " + original : t("siteTextNoResults");
    }

    function filterKeys() {
      const query = search.value.trim().toLocaleLowerCase(lang.value);
      const available = Object.keys({...I18N.tr, ...I18N.en});
      const matches = available.filter((key) => {
        if (scope.value === "navbar") return navbarKeys.has(key);
        if (scope.value === "buttons") return buttonKeys.has(key) || /Btn$|Submit$|^heroCta|^nav[A-Z]/.test(key);
        return true;
      }).map((key) => {
        const original = I18N[lang.value][key] || I18N.tr[key] || I18N.en[key];
        return { key, original, label: state.siteText[lang.value][key] ?? original };
      }).filter(({key, original, label}) => [key, original, label].some(text => text.toLocaleLowerCase(lang.value).includes(query)));
      keys.replaceChildren(...matches.map(({key, label}) => new Option(label.slice(0, 100) + " · " + key, key)));
      keys.value = matches.some(({key}) => key === ui.textKey) ? ui.textKey : matches[0]?.key || "";
      selectKey();
    }
    lang.addEventListener("change", () => { ui.textLang = lang.value; filterKeys(); });
    scope.addEventListener("change", () => { ui.textScope = scope.value; filterKeys(); });
    search.addEventListener("input", () => { ui.textSearch = search.value; filterKeys(); });
    keys.addEventListener("change", selectKey);

    async function save(resetText) {
      if (!keys.value) return;
      const saved = await action("siteText", { lang: lang.value, key: keys.value, reset: resetText, value: value.value });
      if (!saved) return;
      applyI18n();
      if (ui.activeView === "admin" && ui.adminTab === "texts") renderSiteTexts(container);
      showToast(t("siteTextSaved"));
    }
    form.addEventListener("submit", (e) => { e.preventDefault(); save(false); });
    reset.addEventListener("click", () => save(true));
    filterKeys();
  }

  function renderAdminView() {
    if (!isAdmin()) return;

    document.querySelectorAll("#adminTabButtons .seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.atab === ui.adminTab);
    });

    const container = document.getElementById("adminPanelContent");
    if (ui.adminTab === "add") renderAdminMovieForm(container);
    else if (ui.adminTab === "catalog") renderAdminCatalog(container);
    else if (ui.adminTab === "categories") renderAdminCategories(container);
    else if (ui.adminTab === "editor") renderContentEditor(container);
    else if (ui.adminTab === "texts") renderSiteTexts(container);
    else if (ui.adminTab === "members") renderAdminMembers(container);
    else renderAdminModeration(container);
  }

  function renderAdminMovieForm(container) {
    const editing = ui.editingMovieId ? getAllMovies().find((m) => m.id === ui.editingMovieId) : null;
    const cats = getAllCategories();
    const moodChoices = [
      { id: "epic", label: t("moodEpic") },
      { id: "dark", label: t("moodDark") },
      { id: "cosmic", label: t("moodCosmic") },
      { id: "mindbending", label: t("moodMind") },
      { id: "emotional", label: t("moodEmotional") }
    ];

    const val = (obj, fallback = "") => {
      if (!obj) return fallback;
      if (typeof obj === "string") return obj;
      return obj.tr || obj.en || fallback;
    };
    const valEn = (obj) => (obj && typeof obj === "object" && obj.en ? obj.en : "");
    const genresStr = editing
      ? (Array.isArray(editing.genres?.tr) ? editing.genres.tr : Array.isArray(editing.genres) ? editing.genres : []).join(", ")
      : "";

    container.innerHTML = `
      <div class="panel">
        ${
          editing
            ? `<div class="admin-banner-edit">
                 <span>✏️ <strong>${esc(t("adminEditingBanner"))}</strong> ${esc(editing.title)}</span>
                 <button class="btn btn-ghost btn-sm" id="cancelEditMovieBtn" type="button">${esc(t("adminCancelEdit"))}</button>
               </div>`
            : ""
        }
        <form id="adminMovieForm" class="stack-form">
          <div class="form-field">
            <label for="admMediaType">${esc(t("fieldMediaType"))}</label>
            <select class="select-input" id="admMediaType">
              <option value="film">${esc(t("mediaFilm"))}</option>
              <option value="series" ${editing && mediaKind(editing) === "series" ? "selected" : ""}>${esc(t("mediaSeries"))}</option>
            </select>
          </div>
          <div class="form-row hidden" id="admSeriesFields">
            <div class="form-field">
              <label for="admSeasons">${esc(t("fieldSeasonCount"))}</label>
              <input id="admSeasons" type="number" min="1" max="100000" value="${esc(editing?.seasons || "")}" />
            </div>
            <div class="form-field">
              <label for="admEpisodes">${esc(t("fieldEpisodeCount"))}</label>
              <input id="admEpisodes" type="number" min="1" max="100000" value="${esc(editing?.episodes || "")}" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-field">
              <label for="admTitle">${esc(t("fieldTitle"))}</label>
              <input id="admTitle" type="text" required value="${esc(editing ? editing.title : "")}" placeholder="Örn: Blade Runner 2049" />
            </div>
            <div class="form-field">
              <label for="admCategory">${esc(t("fieldCategory"))}</label>
              <select id="admCategory" class="select-input">
                ${cats
                  .map(
                    (c) =>
                      `<option value="${esc(c.id)}" ${editing && editing.universe === c.id ? "selected" : ""}>${esc(loc(c.name))}</option>`
                  )
                  .join("")}
              </select>
            </div>
          </div>

          <div class="admin-grid-3">
            <div class="form-field">
              <label for="admYear">${esc(t("fieldYear"))}</label>
              <input id="admYear" type="number" min="1920" max="2035" value="${esc(editing ? editing.year : 2024)}" />
            </div>
            <div class="form-field">
              <label for="admDuration" id="admDurationLabel">${esc(t("fieldDuration"))}</label>
              <input id="admDuration" type="number" min="1" max="500" value="${esc(editing ? editing.duration : 135)}" />
            </div>
            <div class="form-field">
              <label for="admRating">${esc(t("fieldRating"))}</label>
              <input id="admRating" type="number" step="0.1" min="1" max="10" value="${esc(editing ? editing.rating : 8.2)}" />
            </div>
          </div>

          <div class="form-row">
            <div class="form-field">
              <label for="admDirector">${esc(t("fieldDirector"))}</label>
              <input id="admDirector" type="text" value="${esc(editing ? editing.director : "")}" placeholder="Denis Villeneuve" />
            </div>
            <div class="form-field">
              <label for="admBadge">${esc(t("fieldBadge"))}</label>
              <input id="admBadge" type="text" value="${esc(editing ? editing.badge : "")}" placeholder="Bilim Kurgu • Klasik" />
            </div>
          </div>

          <div class="form-row">
            <div class="form-field">
              <label for="admGradient">${esc(t("fieldGradient"))}</label>
              <select id="admGradient" class="select-input">
                ${POSTER_PRESETS.map(
                  (p) =>
                    `<option value="${esc(p.gradient)}" ${editing && editing.gradient === p.gradient ? "selected" : ""}>${esc(p.label)}</option>`
                ).join("")}
              </select>
            </div>
            <div class="form-field">
              <label for="admImageUrl">${esc(t("fieldImageUrl"))}</label>
              <input id="admImageUrl" type="url" value="${esc(editing?.imageUrl || "")}" placeholder="https://..." />
            </div>
          </div>

          <div class="form-field">
            <label for="admTrailerUrl">${esc(t("trailer"))} (YouTube)</label>
            <input id="admTrailerUrl" type="url" value="${esc(editing?.trailerUrl || "")}" placeholder="https://www.youtube.com/watch?v=..." />
          </div>

          <div class="form-field">
            <label>${esc(t("fieldMoods"))}</label>
            <div class="admin-check-grid">
              ${moodChoices
                .map(
                  (mc) => `
                    <label class="admin-check-pill">
                      <input type="checkbox" name="admMoods" value="${esc(mc.id)}" ${editing?.moods?.includes(mc.id) ? "checked" : ""} />
                      <span>${esc(mc.label)}</span>
                    </label>
                  `
                )
                .join("")}
            </div>
          </div>

          <div class="form-row">
            <div class="form-field">
              <label for="admGenres">${esc(t("fieldGenres"))}</label>
              <input id="admGenres" type="text" value="${esc(genresStr)}" placeholder="Bilim Kurgu, Noir, Gizem" />
            </div>
            <div class="form-field">
              <label for="admChars">${esc(t("fieldCharacters"))}</label>
              <input id="admChars" type="text" value="${esc((editing?.keyCharacters || []).join(", "))}" placeholder="K, Rick Deckard, Joi" />
            </div>
          </div>

          <div class="form-field">
            <label for="admCast">${esc(t("movieCast"))}</label>
            <textarea id="admCast" rows="3" placeholder="${esc(t("movieCastHint"))}">${esc((editing?.cast || []).join("\n"))}</textarea>
          </div>
          <div class="form-field">
            <label for="admTagline">${esc(t("fieldTagline"))}</label>
            <input id="admTagline" type="text" value="${esc(val(editing?.tagline))}" />
          </div>

          <div class="form-field">
            <label for="admPremise">${esc(t("fieldPremise"))}</label>
            <textarea id="admPremise" rows="2" required>${esc(val(editing?.premise))}</textarea>
          </div>

          <div class="form-field">
            <label for="admSpoiler">${esc(t("fieldSpoiler"))}</label>
            <textarea id="admSpoiler" rows="4" required>${esc(val(editing?.spoilerSummary))}</textarea>
          </div>

          <div class="admin-grid-3">
            <div class="form-field">
              <label for="admWhy">${esc(t("fieldWhyWatch"))}</label>
              <input id="admWhy" type="text" value="${esc(val(editing?.whyWatch))}" />
            </div>
            <div class="form-field">
              <label for="admImpact">${esc(t("fieldImpact"))}</label>
              <input id="admImpact" type="text" value="${esc(val(editing?.universeImpact))}" />
            </div>
            <div class="form-field">
              <label for="admWatchNote">${esc(t("fieldWatchNote"))}</label>
              <input id="admWatchNote" type="text" value="${esc(val(editing?.watchOrderNote))}" />
            </div>
          </div>

          <details class="modal-section" style="margin-bottom:0">
            <summary style="cursor:pointer;font-weight:600;color:var(--muted)">🌐 ${esc(t("fieldEnOptional"))}</summary>
            <div class="stack-form" style="margin-top:12px">
              <div class="form-field">
                <label for="admPremiseEn">Premise (EN)</label>
                <textarea id="admPremiseEn" rows="2">${esc(valEn(editing?.premise))}</textarea>
              </div>
              <div class="form-field">
                <label for="admSpoilerEn">Spoiler Summary (EN)</label>
                <textarea id="admSpoilerEn" rows="3">${esc(valEn(editing?.spoilerSummary))}</textarea>
              </div>
              <div class="form-field">
                <label for="admWhyEn">Why Watch? (EN)</label>
                <input id="admWhyEn" type="text" value="${esc(valEn(editing?.whyWatch))}" />
              </div>
            </div>
          </details>

          <div class="modal-footer">
            <button class="btn btn-primary" type="submit">${esc(editing ? t("updateMovieBtn") : t("saveMovieBtn"))}</button>
          </div>
        </form>
      </div>
    `;

    const typeSelect = container.querySelector("#admMediaType");
    const duration = container.querySelector("#admDuration");
    const syncMediaFields = () => {
      const series = typeSelect.value === "series";
      container.querySelector("#admSeriesFields").classList.toggle("hidden", !series);
      container.querySelector("#admDurationLabel").textContent = t(series ? "fieldEpisodeRuntime" : "fieldDuration");
    };
    syncMediaFields();
    typeSelect.addEventListener("change", () => {
      if (!editing) duration.value = typeSelect.value === "series" ? "45" : "135";
      syncMediaFields();
    });

    const cancelBtn = document.getElementById("cancelEditMovieBtn");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", () => {
        ui.editingMovieId = null;
        renderAdminMovieForm(container);
      });
    }

    document.getElementById("adminMovieForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const title = document.getElementById("admTitle").value.trim();
      const premiseMain = document.getElementById("admPremise").value.trim();
      const spoilerMain = document.getElementById("admSpoiler").value.trim();
      if (!title || !premiseMain || !spoilerMain) return;

      const selectedMoods = Array.from(document.querySelectorAll('input[name="admMoods"]:checked')).map((el) => el.value);
      const genresArr = document
        .getElementById("admGenres")
        .value.split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const charsArr = document
        .getElementById("admChars")
        .value.split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const premiseEn = document.getElementById("admPremiseEn").value.trim() || premiseMain;
      const spoilerEn = document.getElementById("admSpoilerEn").value.trim() || spoilerMain;
      const whyMain = document.getElementById("admWhy").value.trim();
      const whyEn = document.getElementById("admWhyEn").value.trim() || whyMain;
      const taglineMain = document.getElementById("admTagline").value.trim();
      const impactMain = document.getElementById("admImpact").value.trim();
      const watchNoteMain = document.getElementById("admWatchNote").value.trim();
      const catId = document.getElementById("admCategory").value;

      const payload = {
        mediaType: typeSelect.value,
        seasons: Number(container.querySelector("#admSeasons").value) || null,
        episodes: Number(container.querySelector("#admEpisodes").value) || null,
        trailerUrl: document.getElementById("admTrailerUrl").value.trim(),
        title,
        universe: catId,
        year: Number(document.getElementById("admYear").value) || 2024,
        duration: Number(document.getElementById("admDuration").value) || 120,
        rating: Math.min(10, Math.max(1, Number(document.getElementById("admRating").value) || 7.5)),
        moods: selectedMoods.length ? selectedMoods : ["epic"],
        director: document.getElementById("admDirector").value.trim() || "—",
        gradient: document.getElementById("admGradient").value,
        imageUrl: document.getElementById("admImageUrl").value.trim(),
        badge: document.getElementById("admBadge").value.trim() || loc(getCategoryMeta(catId).name),
        genres: { tr: genresArr.length ? genresArr : ["Sinema"], en: genresArr.length ? genresArr : ["Cinema"] },
        tagline: { tr: taglineMain, en: taglineMain },
        premise: { tr: premiseMain, en: premiseEn },
        spoilerSummary: { tr: spoilerMain, en: spoilerEn },
        universeImpact: { tr: impactMain, en: impactMain },
        watchOrderNote: { tr: watchNoteMain, en: watchNoteMain },
        keyCharacters: charsArr,
        cast: document.getElementById("admCast").value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean),
        whyWatch: { tr: whyMain, en: whyEn }
      };

      if (!(await action("movie", { id: editing?.id || "", movie: payload }))) return;
      ui.editingMovieId = null;
      showToast(t(editing ? "toastMovieUpdated" : "toastMovieSaved"));
      populateDynamicSelectors();
      ui.adminTab = "catalog";
      renderAdminView();
    });
  }

  function renderAdminCatalog(container) {
    const q = ui.adminCatalogQuery.trim().toLowerCase();
    const movies = getAllMovies().filter((m) => !q || m.title.toLowerCase().includes(q) || m.director.toLowerCase().includes(q));

    container.innerHTML = `
      <div class="panel">
        <div class="toolbar">
          <input id="adminCatalogSearch" type="search" class="select-input" style="max-width:300px" value="${esc(ui.adminCatalogQuery)}" placeholder="${esc(t("searchPlaceholder"))}" />
          <button class="btn btn-primary btn-sm" id="adminQuickAddBtn" type="button">${esc(t("adminTabAdd"))}</button>
        </div>
        <div class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Film</th>
                <th>Kategori</th>
                <th>Yıl</th>
                <th>Puan</th>
                <th>İşlemler</th>
              </tr>
            </thead>
            <tbody>
              ${movies
                .map(
                  (m) => `
                    <tr>
                      <td><strong>${esc(m.title)}</strong><br/><small class="muted">${esc(m.director)}</small></td>
                      <td>${getCategoryBadgeHtml(m.universe)} <small>${esc(mediaLabel(m))}</small></td>
                      <td>${m.year}</td>
                      <td>★ ${Number(m.rating).toFixed(1)}</td>
                      <td>
                        <div style="display:flex;gap:6px;flex-wrap:wrap">
                          <button class="btn btn-ghost btn-sm" data-open-movie="${esc(m.id)}" type="button">👁</button>
                          <button class="btn btn-secondary btn-sm" data-adm-edit-movie="${esc(m.id)}" type="button">${esc(t("editBtn"))}</button>
                          <button class="btn btn-danger-outline btn-sm" data-adm-del-movie="${esc(m.id)}" type="button">${esc(t("deleteBtn"))}</button>
                        </div>
                      </td>
                    </tr>
                  `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("adminCatalogSearch").addEventListener("input", (e) => {
      ui.adminCatalogQuery = e.target.value;
      renderAdminCatalog(container);
    });
    document.getElementById("adminQuickAddBtn").addEventListener("click", () => {
      ui.editingMovieId = null;
      ui.adminTab = "add";
      renderAdminView();
    });
  }

  function renderAdminCategories(container, editing = null) {
    const cats = getAllCategories();
    const movies = getAllMovies();

    container.innerHTML = `
      <div class="guide-grid">
        <div class="panel" style="margin-bottom:0">
          <h3 style="margin-bottom:12px">${esc(t("addCategoryBtn"))}</h3>
          <form id="adminCategoryForm" class="stack-form">
            <div class="form-field">
              <label for="catNameTrInput">${esc(t("catNameTr"))}</label>
              <input id="catNameTrInput" type="text" required maxlength="80" value="${esc(editing?.name.tr || "")}" placeholder="Star Wars" />
            </div>
            <div class="form-field">
              <label for="catNameEnInput">${esc(t("catNameEn"))}</label>
              <input id="catNameEnInput" type="text" maxlength="80" value="${esc(editing?.name.en || "")}" />
            </div>
            <div class="form-field">
              <label for="catColorInput">${esc(t("catColor"))}</label>
              <input id="catColorInput" type="color" value="${esc(editing?.color || "#10b981")}" />
            </div>
            <label class="checkbox-row"><input type="checkbox" id="catGuideTab" ${editing?.guideTab ? "checked" : ""} /> ${esc(t("showGuideCategory"))}</label>
            <label class="checkbox-row"><input type="checkbox" id="catNavbarTab" ${editing?.navbarTab ? "checked" : ""} /> ${esc(t("showNavbarCategory"))}</label>
            <label for="catGuideTr">${esc(t("guideDescriptionTr"))}</label>
            <textarea id="catGuideTr" rows="2" maxlength="2000">${esc(editing?.guideDescription?.tr || "")}</textarea>
            <label for="catGuideEn">${esc(t("guideDescriptionEn"))}</label>
            <textarea id="catGuideEn" rows="2" maxlength="2000">${esc(editing?.guideDescription?.en || "")}</textarea>
            <button class="btn btn-primary" type="submit">${esc(t(editing ? "saveProfileBtn" : "addCategoryBtn"))}</button>
            ${editing ? `<button class="btn btn-ghost" type="button" id="cancelCategoryEdit">${esc(t("adminCancelEdit"))}</button>` : ""}
          </form>
        </div>

        <div class="panel" style="margin-bottom:0">
          <h3 style="margin-bottom:12px">${esc(t("adminTabCategories"))}</h3>
          <div class="mini-thread-list">
            ${cats
              .map((c) => {
                const count = movies.filter((m) => m.universe === c.id).length;
                return `
                  <div class="mini-item" style="cursor:default">
                    <div>
                      <span class="color-dot" style="background:${esc(c.color)}"></span>
                      <strong>${esc(loc(c.name))}</strong>
                      <span class="badge ${c.isSystem ? "badge-cinema" : "badge-gold"}" style="margin-left:6px">${esc(c.isSystem ? t("systemCatLabel") : t("customCatLabel"))}</span>
                      <div class="muted" style="font-size:0.78rem;margin-top:2px">${count} film</div>
                    </div>
                    ${
                      c.isSystem
                        ? ""
                        : `<div class="start-actions"><button class="btn btn-ghost btn-sm" data-edit-category="${esc(c.id)}" type="button">${esc(t("editBtn"))}</button><button class="btn btn-danger-outline btn-sm" data-adm-del-cat="${esc(c.id)}" type="button">${esc(t("deleteBtn"))}</button></div>`
                    }
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      </div>
    `;

    container.querySelector("#cancelCategoryEdit")?.addEventListener("click", () => renderAdminCategories(container));
    container.querySelectorAll("[data-edit-category]").forEach((button) => {
      button.addEventListener("click", () => renderAdminCategories(container,
        cats.find((category) => category.id === button.dataset.editCategory)));
    });
    document.getElementById("adminCategoryForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameTr = document.getElementById("catNameTrInput").value.trim();
      const nameEn = document.getElementById("catNameEnInput").value.trim() || nameTr;
      const color = document.getElementById("catColorInput").value || "#10b981";
      if (!nameTr) return;
      const tr = document.getElementById("catGuideTr").value.trim();
      const en = document.getElementById("catGuideEn").value.trim() || tr;
      const guideTab = document.getElementById("catGuideTab").checked;
      if (!(await action("category", { id: editing?.id, name: { tr: nameTr, en: nameEn }, color, guideTab, navbarTab: document.getElementById("catNavbarTab").checked, guideDescription: { tr, en } }))) return;
      populateDynamicSelectors();
      showToast(t("toastCategoryAdded"));
      renderAdminCategories(container);
    });
  }

  function renderAdminModeration(container) {
    const threads = getAllThreads();

    container.innerHTML = `
      <div class="panel">
        <h3 style="margin-bottom:6px">${esc(t("backupTitle"))}</h3>
        <p class="muted" style="font-size:0.88rem;margin-bottom:14px">${esc(t("backupDesc"))}</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
          <button class="btn btn-gold btn-sm" id="exportJsonBtn" type="button">⬇ ${esc(t("exportJsonBtn"))}</button>
          <label class="btn btn-ghost btn-sm" style="cursor:pointer">
            ⬆ ${esc(t("importJsonBtn"))}
            <input id="importJsonInput" type="file" accept="application/json" class="hidden" />
          </label>
        </div>
      </div>

      <div class="panel">
        <h3 style="margin-bottom:14px">${esc(t("forumTitle"))} (${threads.length})</h3>
        <div class="entries-stack">
          ${threads
            .map(
              (th) => `
                <div class="entry-card">
                  <div class="entry-header" style="flex-wrap:wrap">
                    <div>
                      ${th.isPinned ? `<span class="badge badge-gold">📌 ${esc(t("pinnedBadge"))}</span>` : ""}
                      ${getCategoryBadgeHtml(th.category)}
                      <strong style="margin-left:6px">${esc(loc(th.title))}</strong>
                      <span class="muted" style="margin-left:8px">(${esc(formatEntriesLabel(th.entries.length))})</span>
                    </div>
                    <div style="display:flex;gap:6px">
                      <button class="btn btn-ghost btn-sm" data-adm-pin-thread="${esc(th.id)}" type="button">${esc(th.isPinned ? t("unpinThread") : t("pinThread"))}</button>
                      <button class="btn btn-danger-outline btn-sm" data-adm-del-thread="${esc(th.id)}" type="button">${esc(t("deleteBtn"))}</button>
                    </div>
                  </div>
                  <details style="margin-top:8px">
                    <summary class="muted" style="cursor:pointer;font-size:0.82rem">${esc(t("forumManageEntries"))} (${th.entries.length})</summary>
                    <div style="display:grid;gap:8px;margin-top:10px">
                      ${th.entries
                        .map(
                          (en, idx) => `
                            <div class="mini-item" style="cursor:default">
                              <div style="font-size:0.83rem">
                                <strong>#${idx + 1} ${esc(en.author)}:</strong> ${esc(loc(en.text).slice(0, 120))}
                              </div>
                              <button class="btn btn-danger-outline btn-sm" data-adm-del-entry="${esc(en.id)}" type="button">✕</button>
                            </div>
                          `
                        )
                        .join("")}
                    </div>
                  </details>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
    `;

    document.getElementById("exportJsonBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(Object.fromEntries(
        ["customCategories", "customMovies", "movieOverrides", "deletedMovieIds"].map(key => [key, state[key]])
      ), null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `sinecomic-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(t("toastExportDone"));
    });

    document.getElementById("importJsonInput").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      e.target.value = "";
      if (!file || !window.confirm(t("confirmCatalogImport"))) return;
      try {
        if (file.size > 2000000) throw new Error("invalidData");
        const content = JSON.parse(await file.text());
        if (!(await action("importCatalog", content))) return;
        applyI18n();
        showToast(t("toastImportDone"));
        renderAdminView();
      } catch {
        showToast(t("toastImportError"));
      }
    });
  }

  // ---------------- MODALS ----------------
  function openModal(id) {
    document.getElementById(id).classList.remove("hidden");
  }

  function closeModal(id) {
    document.getElementById(id).classList.add("hidden");
    if (id === "authModal") ui.pendingMovieAfterAuth = null;
  }

  function openAuthModal(tab = "login", options = {}) {
    if (!options.preservePendingMovie) ui.pendingMovieAfterAuth = null;
    document.querySelectorAll("#authModalTabs .seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.authtab === tab);
    });
    document.getElementById("loginForm").classList.toggle("hidden", tab !== "login");
    document.getElementById("registerForm").classList.toggle("hidden", tab !== "register");
    openModal("authModal");
  }

  function finishAuthNavigation() {
    const returnMovieId = ui.pendingMovieAfterAuth;
    ui.pendingMovieAfterAuth = null;
    closeModal("authModal");
    if (returnMovieId && getAllMovies().some((m) => m.id === returnMovieId)) {
      if (ui.activeView === "home") startView();
      else switchView(ui.activeView);
      openMovieModal(returnMovieId);
    } else {
      startView();
    }
  }

  function openNewTopicModal(preselectedMovieId = "") {
    if (!requireAuth()) return;
    populateDynamicSelectors();
    const select = document.getElementById("topicMovieSelect");
    const movies = getAllMovies();
    select.innerHTML =
      `<option value="">${esc(t("topicMovieNone"))}</option>` +
      movies.map((m) => `<option value="${esc(m.id)}">${esc(m.title)} (${m.year}) · ${esc(mediaLabel(m))}</option>`).join("");

    if (preselectedMovieId) {
      select.value = preselectedMovieId;
      const movie = movies.find((m) => m.id === preselectedMovieId);
      if (movie) {
        const catSel = document.getElementById("topicCategorySelect");
        if (Array.from(catSel.options).some((o) => o.value === movie.universe)) {
          catSel.value = movie.universe;
        }
      }
    }
    openModal("newTopicModal");
  }

  function openWatchlistModal() {
    if (!requireAuth()) return;
    const body = document.getElementById("watchlistModalBody");
    const wl = getCurrentWatchlist();
    const savedMovies = getAllMovies().filter((m) => wl.includes(m.id));
    if (!savedMovies.length) {
      body.innerHTML = `<p class="muted" style="margin-top:12px">${esc(t("watchlistEmpty"))}</p>`;
    } else {
      body.innerHTML =
        `<div class="mini-movie-list" style="margin-top:14px">` +
        savedMovies
          .map(
            (m) => `
              <div class="mini-item">
                <div class="mini-item-main" data-open-movie="${esc(m.id)}" style="cursor:pointer;flex:1">
                  <h4>${esc(m.title)} (${m.year})</h4>
                  <div class="mini-item-meta">
                    ${getCategoryBadgeHtml(m.universe)}
                    <span>★ ${Number(m.rating).toFixed(1)}</span>
                  </div>
                </div>
                <button class="btn btn-danger-outline btn-sm" data-remove-wl="${esc(m.id)}" type="button">✕</button>
              </div>
            `
          )
          .join("") +
        `</div>`;
    }
    openModal("watchlistModal");
  }

  // ---------------- EVENT WIRING ----------------
  function bindEvents() {
    document.getElementById("brandBtn").addEventListener("click", startView);
    document.getElementById("dashboardList").addEventListener("click", openWatchlistModal);

    document.getElementById("homeSliderPrev").addEventListener("click", () => stepHomeSlider(-1));
    document.getElementById("homeSliderNext").addEventListener("click", () => stepHomeSlider(1));
    document.getElementById("homeSliderDots").addEventListener("click", (e) => {
      const dot = e.target.closest("[data-slider-dot]");
      if (!dot) return;
      ui.sliderIndex = Number(dot.dataset.sliderDot);
      updateHomeSliderPosition();
    });
    let touchStartX = null;
    const sliderEl = document.getElementById("homeSlider");
    sliderEl.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
    }, { passive: true });
    sliderEl.addEventListener("touchend", (e) => {
      if (touchStartX === null || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) >= 40) stepHomeSlider(dx < 0 ? 1 : -1);
    }, { passive: true });

    let navRequest = 0;
    document.querySelector(".nav-links").addEventListener("click", async (event) => {
      const button = event.target.closest("button[data-view]");
      if (!button) return;
      const { view, catalogCategory, catalogType } = button.dataset;
      const request = ++navRequest;
      try {
        await refreshState();
        if (request !== navRequest) return;
        updateHeader();
      } catch {
        if (request !== navRequest) return;
        showToast(t("serverError"));
      }
      if (view === "movies") {
        ui.movieFilter = state.customCategories.some((category) => category.id === catalogCategory) ? catalogCategory : "all";
        ui.mediaTypeFilter = catalogType || "all";
        ui.searchQuery = "";
        document.getElementById("globalSearchInput").value = "";
      }
      switchView(view);
    });

    document.querySelectorAll("[data-jump-view]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.jumpView));
    });

    document.getElementById("heroScrollQuizBtn").addEventListener("click", () => {
      document.getElementById("recommenderPanel").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("runRecommenderBtn").addEventListener("click", runRecommender);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        localStorage.setItem("sineverse_language", state.lang);
        applyI18n();
        updateHeader();
        switchView(ui.activeView);
      });
    });

    document.getElementById("globalSearchInput").addEventListener("input", (e) => {
      ui.searchQuery = e.target.value;
      if (ui.activeView === "movies") renderMoviesGrid();
      else if (ui.activeView === "forum" && !ui.activeThreadId) renderForumList();
    });

    document.getElementById("globalSearchInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && ui.searchQuery.trim() && !["movies", "forum"].includes(ui.activeView)) {
        switchView("movies");
      }
    });

    document.getElementById("universeTabButtons").addEventListener("click", (event) => {
      const button = event.target.closest("[data-utab]");
      if (!button) return;
      ui.universeTab = button.dataset.utab;
      renderUniverseGuide();
    });

    document.getElementById("movieFilterPills").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-ufilter]");
      if (!btn) return;
      ui.movieFilter = btn.dataset.ufilter;
      renderMoviesGrid();
    });

    document.getElementById("mediaTypeFilter").addEventListener("change", (event) => {
      ui.mediaTypeFilter = event.target.value;
      renderMoviesGrid();
    });
    document.getElementById("movieSortSelect").addEventListener("change", (e) => {
      ui.movieSort = e.target.value;
      renderMoviesGrid();
    });

    document.getElementById("forumCategoryPills").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-fcat]");
      if (!btn) return;
      ui.forumCategory = btn.dataset.fcat;
      renderForumList();
    });

    document.getElementById("forumSortSelect").addEventListener("change", (e) => {
      ui.forumSort = e.target.value;
      renderForumList();
    });

    document.getElementById("openNewTopicBtn").addEventListener("click", () => openNewTopicModal());

    document.getElementById("newTopicForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!requireAuth()) return;
      const title = document.getElementById("topicTitleInput").value.trim();
      const body = document.getElementById("topicBodyInput").value.trim();
      if (!title || !body) {
        showToast(t("validationTopic"));
        return;
      }
      const category = document.getElementById("topicCategorySelect").value;
      const movieId = document.getElementById("topicMovieSelect").value || null;
      const isSpoiler = document.getElementById("topicSpoilerCheck").checked;
      const result = await action("thread", { title, text: body, category, movieId, isSpoiler });
      if (!result) return;
      e.target.reset();
      closeModal("newTopicModal");
      showToast(t("toastTopicCreated"));
      switchView("forum");
      openThreadDetail(result.id);
    });

    // Admin tab & lock controls
    document.querySelectorAll("#adminTabButtons .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.adminTab = btn.dataset.atab;
        if (ui.adminTab !== "add") ui.editingMovieId = null;
        renderAdminView();
      });
    });

    // Auth modal & profile controls
    document.getElementById("openAuthBtn").addEventListener("click", () => openAuthModal("login"));
    document.getElementById("openRegisterBtn").addEventListener("click", () => openAuthModal("register"));
    document.getElementById("openSettingsBtn").addEventListener("click", () => {
      document.getElementById("passwordForm").reset();
      openModal("settingsModal");
    });
    themeSelect.addEventListener("change", () => {
      setTheme(themeSelect.value);
      localStorage.setItem("sinecomic_theme", themeSelect.value);
    });
    document.getElementById("passwordForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const current = document.getElementById("currentPassword").value;
      const newPassword = document.getElementById("newPassword").value;
      if (newPassword !== document.getElementById("confirmPassword").value) {
        showToast(t("passwordMismatch"));
        return;
      }
      if (await api("password", { current, new: newPassword })) {
        form.reset();
        showToast(t("passwordUpdated"));
      }
    });

    document.querySelectorAll("#authModalTabs .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => openAuthModal(btn.dataset.authtab, { preservePendingMovie: true }));
    });

    document.getElementById("loginForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const ident = document.getElementById("loginIdentInput").value.trim();
      const password = document.getElementById("loginPassInput").value;
      if (!(await api("login", { ident, password }))) return;
      e.target.reset();
      finishAuthNavigation();
    });

    document.getElementById("registerForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = document.getElementById("regUsernameInput").value.trim();
      const email = document.getElementById("regEmailInput").value.trim();
      const password = document.getElementById("regPassInput").value;
      const badge = document.getElementById("regTeamSelect").value;
      if (!(await api("register", { username, email, password, badge }))) return;
      e.target.reset();
      finishAuthNavigation();
    });

    document.getElementById("openProfileBtn").addEventListener("click", () => {
      const user = getCurrentUser();
      if (!user) return openAuthModal("login");
      document.getElementById("profileNameInput").value = user.username;
      document.getElementById("profileTeamSelect").value = user.badge;
      document.getElementById("profileRoleSummary").textContent = `${user.email} • ${
        user.role === "admin" ? t("roleAdminBadge") : t("roleMemberBadge")
      }`;
      openModal("profileModal");
    });

    document.getElementById("logoutBtn").addEventListener("click", async () => {
      if (!(await api("logout"))) return;
      closeModal("profileModal");
      showToast(t("authLoggedOut"));
      startView();
    });

    document.getElementById("profileForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = document.getElementById("profileNameInput").value.trim();
      const badge = document.getElementById("profileTeamSelect").value;
      if (!(await api("profile", { username, badge }))) return;
      closeModal("profileModal");
      showToast(t("toastProfileUpdated"));
      if (ui.activeView === "dashboard") startView();
    });

    document.getElementById("openWatchlistBtn").addEventListener("click", openWatchlistModal);

    // Close modals
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) closeModal(bd.id);
      });
    });

    // Global delegated clicks
    document.addEventListener("click", async (e) => {
      const openMovieBtn = e.target.closest("[data-open-movie]");
      if (openMovieBtn) {
        closeModal("watchlistModal");
        closeModal("characterModal");
        openMovieModal(openMovieBtn.dataset.openMovie);
        return;
      }

      const openCharBtn = e.target.closest("[data-open-char]");
      if (openCharBtn) {
        openCharacterModal(openCharBtn.dataset.openChar);
        return;
      }

      const discussBtn = e.target.closest("[data-discuss-movie]");
      if (discussBtn) {
        jumpToMovieDiscussion(discussBtn.dataset.discussMovie);
        return;
      }

      const toggleSaveBtn = e.target.closest("[data-toggle-save]");
      if (toggleSaveBtn) {
        toggleWatchlist(toggleSaveBtn.dataset.toggleSave);
        return;
      }

      const removeWlBtn = e.target.closest("[data-remove-wl]");
      if (removeWlBtn) {
        if (await toggleWatchlist(removeWlBtn.dataset.removeWl)) openWatchlistModal();
        return;
      }

      const openThreadBtn = e.target.closest("[data-open-thread]");
      if (openThreadBtn) {
        const tid = openThreadBtn.dataset.openThread;
        if (ui.activeView !== "forum") switchView("forum");
        openThreadDetail(tid);
        return;
      }

      const voteThreadBtn = e.target.closest("[data-vote-thread]");
      if (voteThreadBtn) {
        voteThread(voteThreadBtn.dataset.voteThread, Number(voteThreadBtn.dataset.dir));
        return;
      }

      const voteEntryBtn = e.target.closest("[data-vote-entry]");
      if (voteEntryBtn) {
        voteEntry(voteEntryBtn.dataset.voteEntry);
        return;
      }

      const spoilerShield = e.target.closest("[data-unlock-spoiler]");
      if (spoilerShield) {
        spoilerShield.classList.toggle("locked");
        return;
      }

      // Admin actions (strictly Admin-only)
      const editMovieBtn = e.target.closest("[data-adm-edit-movie]");
      if (editMovieBtn) {
        if (!isAdmin()) return;
        ui.editingMovieId = editMovieBtn.dataset.admEditMovie;
        ui.adminTab = "add";
        renderAdminView();
        return;
      }

      const delMovieBtn = e.target.closest("[data-adm-del-movie]");
      if (delMovieBtn) {
        if (!isAdmin()) return;
        if (!window.confirm(t("confirmDeleteMovie"))) return;
        const mid = delMovieBtn.dataset.admDelMovie;
        if (!(await action("deleteMovie", { id: mid }))) return;
        showToast(t("toastMovieDeleted"));
        renderAdminView();
        return;
      }

      const delCatBtn = e.target.closest("[data-adm-del-cat]");
      if (delCatBtn) {
        if (!isAdmin()) return;
        const cid = delCatBtn.dataset.admDelCat;
        if (getAllMovies().some((m) => m.universe === cid)) {
          showToast(t("catInUseWarn"));
          return;
        }
        if (!(await action("deleteCategory", { id: cid }))) return;
        if (ui.movieFilter === cid) ui.movieFilter = "all";
        populateDynamicSelectors();
        showToast(t("toastCategoryDeleted"));
        renderAdminView();
        return;
      }

      const pinThreadBtn = e.target.closest("[data-adm-pin-thread]");
      if (pinThreadBtn) {
        if (!isAdmin()) return;
        const tid = pinThreadBtn.dataset.admPinThread;
        if (!(await action("pinThread", { id: tid }))) return;
        showToast(t("toastPinUpdated"));
        renderAdminView();
        return;
      }

      const delThreadBtn = e.target.closest("[data-adm-del-thread]");
      if (delThreadBtn) {
        if (!isAdmin()) return;
        if (!window.confirm(t("forumConfirmDeleteThread"))) return;
        const tid = delThreadBtn.dataset.admDelThread;
        if (!(await action("deleteThread", { id: tid }))) return;
        showToast(t("toastThreadDeleted"));
        if (ui.activeView === "forum") renderForumList();
        else if (ui.activeView === "admin") renderAdminView();
        return;
      }

      const delEntryBtn = e.target.closest("[data-adm-del-entry]");
      if (delEntryBtn) {
        if (!isAdmin()) return;
        if (!window.confirm(t("forumConfirmDeleteEntry"))) return;
        const eid = delEntryBtn.dataset.admDelEntry;
        if (!(await action("deleteEntry", { id: eid }))) return;
        showToast(t("toastEntryDeleted"));
        if (ui.activeView === "forum" && ui.activeThreadId) openThreadDetail(ui.activeThreadId);
        else if (ui.activeView === "admin") renderAdminView();
      }
    });
  }

  async function initialize() {
    applyI18n();
    try {
      await Promise.all([refreshInitialContent(), refreshState()]);
      applyI18n();
      updateHeader();
      bindEvents();
      startView();
    } catch {
      const status = document.getElementById("startupStatus");
      status.textContent = t("serverError");
    }
    if (document.querySelector(".view.active")) document.getElementById("startupStatus").remove();
  }

  initialize();
})();
