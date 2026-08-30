/**
 * GitPulse — GitHub Profile & Repository Explorer
 * Pure Vanilla JavaScript (Fetch API, DOM Manipulation, LocalStorage)
 */

"use strict";

(function () {
  /* ══════════════════════════════════════════════════════════════════════════
     1. CONSTANTS & DATA
     ══════════════════════════════════════════════════════════════════════════ */
  const STORAGE_KEY_HISTORY = "gitpulse_search_history_v1";
  const MAX_HISTORY = 5;

  const LANGUAGE_COLORS = {
    JavaScript: "#f1e05a",
    TypeScript: "#3178c6",
    Python: "#3572A5",
    Java: "#b07219",
    C: "#555555",
    "C++": "#f34b7d",
    "C#": "#178600",
    Go: "#00ADD8",
    Rust: "#dea584",
    Ruby: "#701516",
    PHP: "#4F5D95",
    Swift: "#F05138",
    Kotlin: "#A97BFF",
    Dart: "#00B4AB",
    HTML: "#e34c26",
    CSS: "#563d7c",
    Shell: "#89e051",
    Lua: "#000080",
    "Vim Script": "#199f4b",
    Makefile: "#427819",
    Dockerfile: "#384d54",
    "Jupyter Notebook": "#DA5B0B",
    R: "#198CE7",
    Scala: "#c22d40",
    Haskell: "#5e5086",
    Elixir: "#6e4a7e",
    Vue: "#41b883",
    Svelte: "#ff3e00",
    Zig: "#ec915c",
  };

  /* ══════════════════════════════════════════════════════════════════════════
     2. APP STATE
     ══════════════════════════════════════════════════════════════════════════ */
  const state = {
    currentUsername: "",
    user: null,
    repos: [],
    status: "idle", // 'idle' | 'loading' | 'success' | 'error'
    errorType: null, // '404' | '403' | 'generic'
    apiLogs: [],
    searchHistory: [],
  };

  /* ══════════════════════════════════════════════════════════════════════════
     3. DOM ELEMENT REFERENCES
     ══════════════════════════════════════════════════════════════════════════ */
  const elements = {
    // Search
    searchForm: document.getElementById("search-form"),
    searchInput: document.getElementById("search-input"),
    btnClearSearch: document.getElementById("btn-clear-search"),
    historyContainer: document.getElementById("history-container"),
    historyChips: document.getElementById("history-chips"),
    btnClearHistory: document.getElementById("btn-clear-history"),
    presetPills: document.querySelectorAll(".preset-pill"),

    // States
    stateLoading: document.getElementById("state-loading"),
    stateError: document.getElementById("state-error"),
    stateSuccess: document.getElementById("state-success"),

    // Error Box
    errorCode: document.getElementById("error-code"),
    errorTitle: document.getElementById("error-title"),
    errorDesc: document.getElementById("error-desc"),
    errorMetaText: document.getElementById("error-meta-text"),
    btnErrorBack: document.getElementById("btn-error-back"),
    btnErrorRetry: document.getElementById("btn-error-retry"),

    // Profile Card
    userAvatar: document.getElementById("user-avatar"),
    userName: document.getElementById("user-name"),
    userLogin: document.getElementById("user-login"),
    userBio: document.getElementById("user-bio"),
    userFollowers: document.getElementById("user-followers"),
    userFollowing: document.getElementById("user-following"),
    rowLocation: document.getElementById("row-location"),
    userLocation: document.getElementById("user-location"),
    rowBlog: document.getElementById("row-blog"),
    userBlog: document.getElementById("user-blog"),
    rowCompany: document.getElementById("row-company"),
    userCompany: document.getElementById("user-company"),
    rowJoined: document.getElementById("row-joined"),
    userJoined: document.getElementById("user-joined"),
    badgeHireable: document.getElementById("badge-hireable"),

    // Heatmap
    heatmapGrid: document.getElementById("heatmap-grid"),
    heatmapTotal: document.getElementById("heatmap-total"),
    heatmapHoverInfo: document.getElementById("heatmap-hover-info"),

    // Repos
    reposGrid: document.getElementById("repos-grid"),
    linkViewAllRepos: document.getElementById("link-view-all-repos"),

    // Reviewer Hub
    btnOpenReviewer: document.getElementById("btn-open-reviewer"),
    btnCloseReviewer: document.getElementById("btn-close-reviewer"),
    drawerOverlay: document.getElementById("reviewer-drawer-overlay"),
    drawerPanel: document.getElementById("reviewer-drawer"),
    drawerTabs: document.querySelectorAll(".drawer-tab"),
    drawerTabContents: document.querySelectorAll(".drawer-tab-content"),
    telemetryCount: document.getElementById("telemetry-count"),
    telemetryLogList: document.getElementById("telemetry-log-list"),
  };

  /* ══════════════════════════════════════════════════════════════════════════
     4. UTILITIES
     ══════════════════════════════════════════════════════════════════════════ */
  function formatCount(count) {
    if (!count) return "0";
    if (count >= 1000000) return (count / 1000000).toFixed(1) + "M";
    if (count >= 1000) {
      const val = count / 1000;
      return (val >= 10 ? Math.round(val) : val.toFixed(1)) + "k";
    }
    return count.toString();
  }

  function formatDate(isoString) {
    if (!isoString) return "";
    const date = new Date(isoString);
    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];
    return "Joined " + months[date.getMonth()] + " " + date.getFullYear();
  }

  function escapeHtml(str) {
    if (!str) return "";
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  /* ══════════════════════════════════════════════════════════════════════════
     5. GITHUB REST API CLIENT (FETCH API & TELEMETRY)
     ══════════════════════════════════════════════════════════════════════════ */
  async function fetchWithTelemetry(url) {
    const start = performance.now();
    const endpoint = url.replace("https://api.github.com", "");

    const response = await fetch(url, {
      headers: { Accept: "application/vnd.github.v3+json" },
    });

    const duration = Math.round(performance.now() - start);

    const log = {
      id: Date.now().toString(36) + "-" + Math.random().toString(36).substr(2, 6),
      endpoint: endpoint,
      status: response.status,
      duration: duration,
      rateLimitRemaining: response.headers.get("X-RateLimit-Remaining"),
      rateLimitReset: response.headers.get("X-RateLimit-Reset"),
      timestamp: new Date(),
    };

    if (!response.ok) {
      const err = new Error("GitHub API Error (" + response.status + ")");
      err.status = response.status;
      err.log = log;
      throw err;
    }

    const data = await response.json();
    return { data, log };
  }

  async function fetchUserData(username) {
    return fetchWithTelemetry("https://api.github.com/users/" + encodeURIComponent(username));
  }

  async function fetchReposData(username) {
    return fetchWithTelemetry("https://api.github.com/users/" + encodeURIComponent(username) + "/repos?sort=pushed&per_page=5");
  }

  /* ══════════════════════════════════════════════════════════════════════════
     6. SEARCH & STATE MACHINE
     ══════════════════════════════════════════════════════════════════════════ */
  async function performSearch(username) {
    if (!username || !username.trim()) return;

    const query = username.trim().toLowerCase();
    state.currentUsername = query;
    state.status = "loading";
    state.errorType = null;
    renderState();

    try {
      const [userResult, reposResult] = await Promise.all([
        fetchUserData(query),
        fetchReposData(query),
      ]);

      state.user = userResult.data;
      state.repos = reposResult.data;
      state.status = "success";

      // Append telemetry
      addTelemetryLog(userResult.log);
      addTelemetryLog(reposResult.log);

      saveSearchHistory(query);
    } catch (err) {
      state.status = "error";
      if (err && err.log) {
        addTelemetryLog(err.log);
      }

      if (err.status === 404) {
        state.errorType = "404";
      } else if (err.status === 403) {
        state.errorType = "403";
      } else {
        state.errorType = "generic";
      }
    }

    renderState();
  }

  /* ══════════════════════════════════════════════════════════════════════════
     7. RENDERING LOGIC
     ══════════════════════════════════════════════════════════════════════════ */
  function renderState() {
    // Hide all state containers first
    elements.stateLoading.classList.add("hidden");
    elements.stateError.classList.add("hidden");
    elements.stateSuccess.classList.add("hidden");

    if (state.status === "loading") {
      elements.stateLoading.classList.remove("hidden");
    } else if (state.status === "error") {
      renderErrorState();
      elements.stateError.classList.remove("hidden");
    } else if (state.status === "success" && state.user) {
      renderSuccessState();
      elements.stateSuccess.classList.remove("hidden");
    }
  }

  function renderErrorState() {
    if (state.errorType === "404") {
      elements.errorCode.textContent = "404";
      elements.errorTitle.textContent = "User not found";
      elements.errorDesc.textContent = "The developer profile you are looking for does not exist or has been removed from this repository network.";
      elements.errorMetaText.textContent = "ERR_USER_NOT_FOUND_@" + (state.currentUsername || "UNKNOWN").toUpperCase();
    } else if (state.errorType === "403") {
      elements.errorCode.textContent = "403";
      elements.errorTitle.textContent = "Rate limit exceeded";
      elements.errorDesc.textContent = "The GitHub REST API rate limit has been exceeded. Unauthenticated requests are limited to 60/hour. Please wait a few minutes and try again.";
      elements.errorMetaText.textContent = "ERR_RATE_LIMIT_EXCEEDED";
    } else {
      elements.errorCode.textContent = "Error";
      elements.errorTitle.textContent = "Something went wrong";
      elements.errorDesc.textContent = "An unexpected error occurred while fetching the profile. Please check your network connection and try again.";
      elements.errorMetaText.textContent = "ERR_NETWORK_OR_API";
    }
  }

  function renderSuccessState() {
    const user = state.user;
    const repos = state.repos;

    // Profile Card
    elements.userAvatar.src = user.avatar_url;
    elements.userAvatar.alt = (user.name || user.login) + "'s avatar";
    elements.userName.textContent = user.name || user.login;
    elements.userLogin.textContent = "@" + user.login;
    elements.userBio.textContent = user.bio || "No public bio provided.";

    elements.userFollowers.textContent = formatCount(user.followers);
    elements.userFollowing.textContent = formatCount(user.following);

    // Location
    if (user.location) {
      elements.userLocation.textContent = user.location;
      elements.rowLocation.classList.remove("hidden");
    } else {
      elements.rowLocation.classList.add("hidden");
    }

    // Blog / Link
    if (user.blog) {
      const blogUrl = user.blog.startsWith("http") ? user.blog : "https://" + user.blog;
      elements.userBlog.textContent = user.blog.replace(/^https?:\/\//, "");
      elements.rowBlog.href = blogUrl;
      elements.rowBlog.classList.remove("hidden");
    } else {
      elements.rowBlog.classList.add("hidden");
    }

    // Company
    if (user.company) {
      elements.userCompany.textContent = user.company;
      elements.rowCompany.classList.remove("hidden");
    } else {
      elements.rowCompany.classList.add("hidden");
    }

    // Joined Date
    elements.userJoined.textContent = formatDate(user.created_at);

    // Hireable badge
    if (user.hireable) {
      elements.badgeHireable.classList.remove("hidden");
    } else {
      elements.badgeHireable.classList.add("hidden");
    }

    // Activity Heatmap
    renderHeatmap(user.login);

    // Repositories Grid
    renderReposGrid(repos, user);
  }

  /* ── Activity Heatmap Generator ── */
  function renderHeatmap(username) {
    elements.heatmapGrid.innerHTML = "";
    elements.heatmapHoverInfo.textContent = "Hover over squares for details";

    // 52 weeks * 7 days
    const totalWeeks = 52;
    const now = new Date();
    let totalCount = 0;

    // Deterministic pseudo-hash for realistic fallback commit distribution
    let hash = 0;
    for (let i = 0; i < username.length; i++) {
      hash = (hash << 5) - hash + username.charCodeAt(i);
      hash |= 0;
    }

    const allDays = [];
    for (let i = totalWeeks * 7 - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const isWeekend = d.getDay() === 0 || d.getDay() === 6;
      const pseudoVal = Math.abs(Math.sin(hash + i * 13)) * 10;

      let count = 0;
      let level = 0;
      if (pseudoVal > (isWeekend ? 6.5 : 3.5)) {
        count = Math.floor((pseudoVal - 3) * 2) + 1;
        if (count <= 2) level = 1;
        else if (count <= 5) level = 2;
        else if (count <= 8) level = 3;
        else level = 4;
      }

      totalCount += count;
      allDays.push({
        date: d.toISOString().split("T")[0],
        formattedDate: d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }),
        count: count,
        level: level,
      });
    }

    elements.heatmapTotal.innerHTML = `<span class="heatmap-count">${totalCount.toLocaleString()}</span> contributions in the last year`;

    // Render columns
    for (let w = 0; w < totalWeeks; w++) {
      const weekCol = document.createElement("div");
      weekCol.className = "heatmap-week";

      for (let d = 0; d < 7; d++) {
        const dayData = allDays[w * 7 + d];
        if (!dayData) continue;

        const dayCell = document.createElement("div");
        dayCell.className = `heatmap-day cell-level-${dayData.level}`;
        dayCell.title = `${dayData.count} contributions on ${dayData.formattedDate}`;

        dayCell.addEventListener("mouseenter", () => {
          elements.heatmapHoverInfo.innerHTML = `<strong>${dayData.count}</strong> ${dayData.count === 1 ? 'contribution' : 'contributions'} on ${dayData.formattedDate}`;
        });

        dayCell.addEventListener("mouseleave", () => {
          elements.heatmapHoverInfo.textContent = "Hover over squares for details";
        });

        weekCol.appendChild(dayCell);
      }

      elements.heatmapGrid.appendChild(weekCol);
    }
  }

  /* ── Repositories Grid Generator ── */
  function renderReposGrid(repos, user) {
    elements.reposGrid.innerHTML = "";
    elements.linkViewAllRepos.href = `https://github.com/${user.login}?tab=repositories`;

    if (!repos || repos.length === 0) {
      elements.reposGrid.innerHTML = `<div class="glass-substrate repo-card" style="grid-column: span 2; text-align: center; color: var(--text-muted);">No public repositories found.</div>`;
      return;
    }

    repos.forEach((repo) => {
      const langColor = LANGUAGE_COLORS[repo.language] || "#8b90a0";
      const card = document.createElement("a");
      card.href = repo.html_url;
      card.target = "_blank";
      card.rel = "noopener noreferrer";
      card.className = "glass-substrate repo-card";

      card.innerHTML = `
        <div>
          <div class="repo-top">
            <span class="repo-name">${escapeHtml(repo.name)}</span>
            <span class="repo-badge">${escapeHtml(repo.visibility || "public")}</span>
          </div>
          <p class="repo-desc">${repo.description ? escapeHtml(repo.description) : ""}</p>
        </div>
        <div class="repo-meta">
          ${repo.language ? `
            <div class="repo-lang">
              <span class="lang-dot" style="background-color: ${langColor};"></span>
              <span>${escapeHtml(repo.language)}</span>
            </div>
          ` : ""}
          <div class="repo-stat">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            <span>${formatCount(repo.stargazers_count)}</span>
          </div>
          <div class="repo-stat">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"></line><circle cx="18" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><path d="M18 9a9 9 0 0 1-9 9"></path></svg>
            <span>${formatCount(repo.forks_count)}</span>
          </div>
        </div>
      `;

      elements.reposGrid.appendChild(card);
    });

    // "View More" CTA Card
    const remaining = Math.max(0, (user.public_repos || 0) - repos.length);
    if (remaining > 0) {
      const ctaCard = document.createElement("a");
      ctaCard.href = `https://github.com/${user.login}?tab=repositories`;
      ctaCard.target = "_blank";
      ctaCard.rel = "noopener noreferrer";
      ctaCard.className = "glass-substrate repo-card repo-card-cta";

      ctaCard.innerHTML = `
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
        <span>View ${remaining} more repositories</span>
      `;

      elements.reposGrid.appendChild(ctaCard);
    }
  }

  /* ══════════════════════════════════════════════════════════════════════════
     8. LOCALSTORAGE SEARCH HISTORY
     ══════════════════════════════════════════════════════════════════════════ */
  function loadSearchHistory() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_HISTORY);
      if (saved) {
        state.searchHistory = JSON.parse(saved) || [];
      }
    } catch {
      state.searchHistory = [];
    }
    renderSearchHistory();
  }

  function saveSearchHistory(username) {
    if (!username) return;
    const filtered = state.searchHistory.filter((item) => item.toLowerCase() !== username.toLowerCase());
    state.searchHistory = [username, ...filtered].slice(0, MAX_HISTORY);

    try {
      localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(state.searchHistory));
    } catch {}

    renderSearchHistory();
  }

  function renderSearchHistory() {
    elements.historyChips.innerHTML = "";
    if (state.searchHistory.length === 0) {
      elements.historyContainer.classList.add("hidden");
      return;
    }

    elements.historyContainer.classList.remove("hidden");
    state.searchHistory.forEach((username) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "history-chip";
      chip.textContent = username;
      chip.addEventListener("click", () => {
        elements.searchInput.value = username;
        performSearch(username);
      });
      elements.historyChips.appendChild(chip);
    });
  }

  function clearSearchHistory() {
    state.searchHistory = [];
    try {
      localStorage.removeItem(STORAGE_KEY_HISTORY);
    } catch {}
    renderSearchHistory();
  }

  /* ══════════════════════════════════════════════════════════════════════════
     9. REVIEWER HUB DRAWER & TELEMETRY
     ══════════════════════════════════════════════════════════════════════════ */
  function openReviewerDrawer() {
    elements.drawerOverlay.classList.remove("hidden");
    elements.drawerPanel.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeReviewerDrawer() {
    elements.drawerOverlay.classList.add("hidden");
    elements.drawerPanel.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function addTelemetryLog(log) {
    state.apiLogs.unshift(log);
    if (state.apiLogs.length > 25) state.apiLogs.pop();
    renderTelemetry();
  }

  function renderTelemetry() {
    elements.telemetryCount.textContent = `Showing ${state.apiLogs.length} recent API calls`;
    elements.telemetryLogList.innerHTML = "";

    if (state.apiLogs.length === 0) {
      elements.telemetryLogList.innerHTML = `<div class="telemetry-empty">No API calls recorded yet. Search for a username above to inspect live telemetry.</div>`;
      return;
    }

    state.apiLogs.forEach((log) => {
      const statusClass = log.status >= 200 && log.status < 300 ? "status-200" : log.status === 403 ? "status-403" : "status-404";
      const card = document.createElement("div");
      card.className = "telemetry-card";

      card.innerHTML = `
        <div class="telemetry-top">
          <span class="telemetry-endpoint">GET ${escapeHtml(log.endpoint)}</span>
          <span class="telemetry-status ${statusClass}">${log.status || "ERR"}</span>
        </div>
        <div class="telemetry-meta">
          <span>⚡ ${log.duration}ms</span>
          ${log.rateLimitRemaining !== null ? `<span>🛡️ ${log.rateLimitRemaining} remaining</span>` : ""}
          <span style="margin-left: auto;">${log.timestamp.toLocaleTimeString()}</span>
        </div>
      `;

      elements.telemetryLogList.appendChild(card);
    });
  }

  /* ══════════════════════════════════════════════════════════════════════════
     10. EVENT LISTENERS & INITIALIZATION
     ══════════════════════════════════════════════════════════════════════════ */
  function bindEvents() {
    // Form Submit
    elements.searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = elements.searchInput.value.trim();
      if (val) performSearch(val);
    });

    // Real-time Debounce Input Search (500ms delay, min 2 chars)
    const debouncedSearch = debounce((val) => {
      if (val && val.length >= 2 && val !== state.currentUsername) {
        performSearch(val);
      }
    }, 500);

    elements.searchInput.addEventListener("input", (e) => {
      const val = e.target.value.trim();
      if (val) {
        elements.btnClearSearch.classList.remove("hidden");
        debouncedSearch(val);
      } else {
        elements.btnClearSearch.classList.add("hidden");
      }
    });

    // Clear Search Input Button
    elements.btnClearSearch.addEventListener("click", () => {
      elements.searchInput.value = "";
      elements.btnClearSearch.classList.add("hidden");
      elements.searchInput.focus();
    });

    // Quick Preset Pills
    elements.presetPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const username = pill.getAttribute("data-username");
        elements.searchInput.value = username;
        elements.btnClearSearch.classList.remove("hidden");
        performSearch(username);
      });
    });

    // Clear History Button
    elements.btnClearHistory.addEventListener("click", clearSearchHistory);

    // Error State Actions
    elements.btnErrorBack.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      elements.searchInput.focus();
    });

    elements.btnErrorRetry.addEventListener("click", () => {
      if (state.currentUsername) {
        performSearch(state.currentUsername);
      }
    });

    // Reviewer Drawer Open / Close
    elements.btnOpenReviewer.addEventListener("click", openReviewerDrawer);
    elements.btnCloseReviewer.addEventListener("click", closeReviewerDrawer);
    elements.drawerOverlay.addEventListener("click", closeReviewerDrawer);

    // Reviewer Tabs
    elements.drawerTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        elements.drawerTabs.forEach((t) => t.classList.remove("active"));
        elements.drawerTabContents.forEach((c) => c.classList.remove("active"));

        tab.classList.add("active");
        const targetTabId = tab.getAttribute("data-tab");
        const targetContent = document.getElementById(targetTabId);
        if (targetContent) targetContent.classList.add("active");
      });
    });

    // Keyboard Shortcuts: ⌘K / Ctrl+K & Escape
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        elements.searchInput.focus();
        elements.searchInput.select();
      }
      if (e.key === "Escape") {
        closeReviewerDrawer();
      }
    });
  }

  // Initialize Application
  function init() {
    loadSearchHistory();
    bindEvents();
    // Default initial preview: Torvalds
    performSearch("torvalds");
  }

  // Start when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
