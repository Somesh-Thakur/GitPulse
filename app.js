/**
 * GitPulse — GitHub Profile & Repository Explorer
 * Pure Vanilla JavaScript (Fetch API, DOM Manipulation, LocalStorage, Telemetry, Cache & PAT Support)
 */

"use strict";

(function () {
  /* ══════════════════════════════════════════════════════════════════════════
     1. CONSTANTS & DATA
     ══════════════════════════════════════════════════════════════════════════ */
  const STORAGE_KEY_HISTORY = "gitpulse_search_history_v1";
  const STORAGE_KEY_TOUR = "gitpulse_tour_completed_v1";
  const STORAGE_KEY_PAT = "gitpulse_github_pat_v1";
  const CACHE_PREFIX = "gitpulse_cache_";
  const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes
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

  // High-fidelity offline fallback demo profiles (prevents broken UI during rate limits)
  const DEMO_PROFILES = {
    "somesh-thakur": {
      user: {
        login: "Somesh-Thakur",
        name: "Somesh Sanjay Thakur",
        avatar_url: "https://avatars.githubusercontent.com/u/132148110?v=4",
        html_url: "https://github.com/Somesh-Thakur",
        bio: "First-Year Computer Science & Engineering Undergraduate. Passionate about Full-Stack Web Development, Clean UI Systems, and Open Source.",
        public_repos: 8,
        followers: 12,
        following: 6,
        created_at: "2023-04-15T00:00:00Z",
        location: "Chennai, India",
        blog: "https://github.com/Somesh-Thakur",
        company: "SRM Institute of Science and Technology",
        hireable: true,
      },
      repos: [
        {
          name: "GitPulse",
          html_url: "https://github.com/Somesh-Thakur/GitPulse",
          description: "⚡ Explore the Open Source Graph. A sleek, Apple-inspired GitHub Profile & Repository Explorer built with HTML5, CSS3, and Vanilla JavaScript (Fetch API).",
          language: "JavaScript",
          stargazers_count: 14,
          forks_count: 3,
          visibility: "public",
        },
        {
          name: "Maina-Final-Portfolio",
          html_url: "https://github.com/Somesh-Thakur/Maina-Final-Portfolio",
          description: "An ad-free, high-fidelity web music streaming app featuring dynamic ambient visuals, synced karaoke lyrics, and audio EQ.",
          language: "TypeScript",
          stargazers_count: 8,
          forks_count: 2,
          visibility: "public",
        },
        {
          name: "SRM-Timetable-extractor",
          html_url: "https://github.com/Somesh-Thakur/SRM-Timetable-extractor",
          description: "A fast, client-side timetable extractor and parser engineered for SRM University Academia portal schedules.",
          language: "Python",
          stargazers_count: 6,
          forks_count: 1,
          visibility: "public",
        },
        {
          name: "professional-invoice-gen",
          html_url: "https://github.com/Somesh-Thakur/professional-invoice-gen",
          description: "A minimalist, client-side PDF invoice generator with dynamic itemized tax calculation and export capabilities.",
          language: "HTML",
          stargazers_count: 4,
          forks_count: 0,
          visibility: "public",
        },
        {
          name: "DevEcho-Chat",
          html_url: "https://github.com/Somesh-Thakur",
          description: "Real-time developer community chat client with markdown code highlighting and WebSocket synchronization.",
          language: "JavaScript",
          stargazers_count: 3,
          forks_count: 1,
          visibility: "public",
        },
      ],
    },
    torvalds: {
      user: {
        login: "torvalds",
        name: "Linus Torvalds",
        avatar_url: "https://avatars.githubusercontent.com/u/1024025?v=4",
        html_url: "https://github.com/torvalds",
        bio: "Creator of Linux and Git. Working on the Linux kernel.",
        public_repos: 7,
        followers: 245000,
        following: 0,
        created_at: "2011-09-03T15:26:22Z",
        location: "Portland, OR",
        blog: "https://kernel.org",
        company: "Linux Foundation",
        hireable: false,
      },
      repos: [
        {
          name: "linux",
          html_url: "https://github.com/torvalds/linux",
          description: "Linux kernel source tree",
          language: "C",
          stargazers_count: 182000,
          forks_count: 54000,
          visibility: "public",
        },
        {
          name: "subsurface-for-dirk",
          html_url: "https://github.com/torvalds/subsurface-for-dirk",
          description: "Subsurface dive log program repository for Dirk Hohndel",
          language: "C++",
          stargazers_count: 512,
          forks_count: 140,
          visibility: "public",
        },
        {
          name: "pesconvert",
          html_url: "https://github.com/torvalds/pesconvert",
          description: "PES embroidery file converter",
          language: "C",
          stargazers_count: 340,
          forks_count: 45,
          visibility: "public",
        },
        {
          name: "libdc-compat",
          html_url: "https://github.com/torvalds/libdc-compat",
          description: "Compatibility library for subsurface dive computer support",
          language: "C",
          stargazers_count: 190,
          forks_count: 30,
          visibility: "public",
        },
        {
          name: "test-tlb",
          html_url: "https://github.com/torvalds/test-tlb",
          description: "Simple test application for TLB performance evaluation",
          language: "C",
          stargazers_count: 280,
          forks_count: 22,
          visibility: "public",
        },
      ],
    },
    shadcn: {
      user: {
        login: "shadcn",
        name: "shadcn",
        avatar_url: "https://avatars.githubusercontent.com/u/124599?v=4",
        html_url: "https://github.com/shadcn",
        bio: "Designing and building UI components. Creator of shadcn/ui.",
        public_repos: 42,
        followers: 128000,
        following: 4,
        created_at: "2009-09-09T00:00:00Z",
        location: "San Francisco, CA",
        blog: "https://ui.shadcn.com",
        company: "Vercel",
        hireable: true,
      },
      repos: [
        {
          name: "ui",
          html_url: "https://github.com/shadcn-ui/ui",
          description: "Beautifully designed components that you can copy and paste into your apps. Accessible. Customizable. Open Source.",
          language: "TypeScript",
          stargazers_count: 82000,
          forks_count: 6500,
          visibility: "public",
        },
        {
          name: "taxonomy",
          html_url: "https://github.com/shadcn/taxonomy",
          description: "An open source application built using the new router, server components and everything new in Next.js 13.",
          language: "TypeScript",
          stargazers_count: 19500,
          forks_count: 3100,
          visibility: "public",
        },
        {
          name: "next-template",
          html_url: "https://github.com/shadcn/next-template",
          description: "Next.js 14 template with shadcn/ui and Tailwind CSS",
          language: "TypeScript",
          stargazers_count: 4200,
          forks_count: 450,
          visibility: "public",
        },
        {
          name: "typography",
          html_url: "https://github.com/shadcn/typography",
          description: "Tailwind CSS typography plugin presets",
          language: "JavaScript",
          stargazers_count: 1800,
          forks_count: 120,
          visibility: "public",
        },
        {
          name: "playground",
          html_url: "https://github.com/shadcn/playground",
          description: "OpenAI playground clone with React",
          language: "TypeScript",
          stargazers_count: 2400,
          forks_count: 210,
          visibility: "public",
        },
      ],
    },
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
    rateLimitResetTime: null,
    apiLogs: [],
    searchHistory: [],
    tourStep: 0,
    githubToken: null,
  };

  /* ══════════════════════════════════════════════════════════════════════════
     3. DOM ELEMENT REFERENCES
     ══════════════════════════════════════════════════════════════════════════ */
  const elements = {
    // Search
    searchForm: document.getElementById("search-form"),
    searchInput: document.getElementById("search-input"),
    btnClearSearch: document.getElementById("btn-clear-search"),
    kbdHint: document.getElementById("kbd-hint"),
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
    btnErrorDemo: document.getElementById("btn-error-demo"),
    btnErrorToken: document.getElementById("btn-error-token"),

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

    // PAT Manager Elements
    patInput: document.getElementById("pat-input"),
    btnSavePat: document.getElementById("btn-save-pat"),
    btnClearPat: document.getElementById("btn-clear-pat"),
    patStatusMsg: document.getElementById("pat-status-msg"),

    // Navbar items for Tour
    btnStartTour: document.getElementById("btn-start-tour"),
    navGithubLink: document.getElementById("nav-github-link"),

    // Tour Overlay Elements
    tourOverlay: document.getElementById("tour-overlay"),
    tourBackdrop: document.getElementById("tour-backdrop"),
    tourTooltip: document.getElementById("tour-tooltip"),
    tourArrow: document.getElementById("tour-arrow"),
    tourStepBadge: document.getElementById("tour-step-badge"),
    tourTitle: document.getElementById("tour-title"),
    tourDesc: document.getElementById("tour-desc"),
    btnNextTour: document.getElementById("btn-next-tour"),
    btnSkipTour: document.getElementById("btn-skip-tour"),
  };

  /* ══════════════════════════════════════════════════════════════════════════
     4. CACHE & TOKEN HELPERS
     ══════════════════════════════════════════════════════════════════════════ */
  function getStoredPAT() {
    try {
      return localStorage.getItem(STORAGE_KEY_PAT) || null;
    } catch {
      return null;
    }
  }

  function setStoredPAT(token) {
    try {
      if (token) {
        localStorage.setItem(STORAGE_KEY_PAT, token.trim());
      } else {
        localStorage.removeItem(STORAGE_KEY_PAT);
      }
    } catch {}
  }

  function getCachedProfile(username) {
    if (!username) return null;
    try {
      const raw = localStorage.getItem(CACHE_PREFIX + username.toLowerCase());
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (Date.now() - parsed.timestamp < CACHE_TTL_MS) {
        return parsed.data;
      }
    } catch {}
    return null;
  }

  function setCachedProfile(username, data) {
    if (!username || !data) return;
    try {
      localStorage.setItem(
        CACHE_PREFIX + username.toLowerCase(),
        JSON.stringify({ timestamp: Date.now(), data })
      );
    } catch {}
  }

  /* ══════════════════════════════════════════════════════════════════════════
     5. UTILITIES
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
     6. GITHUB REST API CLIENT (FETCH API & TELEMETRY)
     ══════════════════════════════════════════════════════════════════════════ */
  async function fetchWithTelemetry(url) {
    const start = performance.now();
    const endpoint = url.replace("https://api.github.com", "");

    const headers = { Accept: "application/vnd.github.v3+json" };
    const pat = getStoredPAT();
    if (pat) {
      headers["Authorization"] = `Bearer ${pat}`;
    }

    const response = await fetch(url, { headers });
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

    if (response.headers.get("X-RateLimit-Reset")) {
      state.rateLimitResetTime = parseInt(response.headers.get("X-RateLimit-Reset"), 10) * 1000;
    }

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
     7. SEARCH & STATE MACHINE (WITH CACHING & 403 RECOVERY)
     ══════════════════════════════════════════════════════════════════════════ */
  async function performSearch(username, bypassCache = false) {
    if (!username || !username.trim()) return;

    const query = username.trim().toLowerCase();
    state.currentUsername = query;

    // Check LocalStorage Cache (0 API calls, instant response)
    if (!bypassCache) {
      const cached = getCachedProfile(query);
      if (cached && cached.user && cached.repos) {
        state.user = cached.user;
        state.repos = cached.repos;
        state.status = "success";
        state.errorType = null;
        renderState();
        saveSearchHistory(query);
        return;
      }
    }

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

      // Cache fresh data for 30 minutes
      setCachedProfile(query, { user: state.user, repos: state.repos });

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

  function loadDemoProfile(username) {
    const key = (username || "somesh-thakur").toLowerCase();
    const demo = DEMO_PROFILES[key] || DEMO_PROFILES["somesh-thakur"];

    state.user = demo.user;
    state.repos = demo.repos;
    state.status = "success";
    state.errorType = null;
    state.currentUsername = demo.user.login;

    renderState();
    saveSearchHistory(demo.user.login);
  }

  /* ══════════════════════════════════════════════════════════════════════════
     8. RENDERING LOGIC
     ══════════════════════════════════════════════════════════════════════════ */
  function renderState() {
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
    elements.btnErrorDemo.classList.add("hidden");
    elements.btnErrorToken.classList.add("hidden");

    if (state.errorType === "404") {
      elements.errorCode.textContent = "404";
      elements.errorTitle.textContent = "User not found";
      elements.errorDesc.textContent = "The developer profile you are looking for does not exist or has been removed from this repository network.";
      elements.errorMetaText.textContent = "ERR_USER_NOT_FOUND_@" + (state.currentUsername || "UNKNOWN").toUpperCase();
    } else if (state.errorType === "403") {
      elements.errorCode.textContent = "403";
      elements.errorTitle.textContent = "Rate limit exceeded (60 req/hr)";
      
      let minutesLeft = 15;
      if (state.rateLimitResetTime) {
        minutesLeft = Math.max(1, Math.ceil((state.rateLimitResetTime - Date.now()) / 60000));
      }

      elements.errorDesc.innerHTML = `
        GitHub allows <strong>60 unauthenticated requests/hour</strong> per IP address. Your quota resets in approximately <strong>${minutesLeft} min</strong>.<br/><br/>
        💡 <em>Fix for Free:</em> You can load an offline demo profile instantly or add a free GitHub Personal Access Token to unlock <strong>5,000 requests/hour</strong>!
      `;
      elements.errorMetaText.textContent = `ERR_RATE_LIMIT_EXCEEDED (RESETS_IN_${minutesLeft}M)`;

      // Reveal 403 recovery action buttons
      elements.btnErrorDemo.classList.remove("hidden");
      elements.btnErrorToken.classList.remove("hidden");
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

    // Fetch and render REAL Activity Heatmap
    fetchAndRenderRealHeatmap(user.login);

    // Repositories Grid
    renderReposGrid(repos, user);
  }

  /* ── Real Activity Heatmap Fetcher & Renderer ── */
  async function fetchAndRenderRealHeatmap(username) {
    elements.heatmapGrid.innerHTML = "";
    elements.heatmapHoverInfo.textContent = "Hover over squares for details";
    elements.heatmapTotal.innerHTML = `<span class="heatmap-count">...</span> loading contributions`;

    const totalWeeks = 52;
    const now = new Date();
    let daysMap = {};
    let totalContributions = 0;

    try {
      const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`);
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.contributions)) {
          totalContributions = data.total?.lastYear ?? 0;
          data.contributions.forEach((c) => {
            daysMap[c.date] = { count: c.count, level: c.level };
          });
        }
      }
    } catch {
      // Offline / blocked: default to empty / demo
    }

    const allDays = [];
    for (let i = totalWeeks * 7 - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      const dayRecord = daysMap[dateStr] || { count: 0, level: 0 };

      allDays.push({
        date: dateStr,
        formattedDate: d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }),
        count: dayRecord.count,
        level: Math.min(4, Math.max(0, dayRecord.level)),
      });
    }

    elements.heatmapTotal.innerHTML = `<span class="heatmap-count">${totalContributions.toLocaleString()}</span> contributions in the last year`;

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
          elements.heatmapHoverInfo.innerHTML = `<strong>${dayData.count}</strong> ${dayData.count === 1 ? "contribution" : "contributions"} on ${dayData.formattedDate}`;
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
     9. LOCALSTORAGE SEARCH HISTORY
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
     10. REVIEWER HUB DRAWER & TELEMETRY
     ══════════════════════════════════════════════════════════════════════════ */
  function openReviewerDrawer(defaultTab = null) {
    elements.drawerOverlay.classList.remove("hidden");
    elements.drawerPanel.classList.remove("hidden");
    document.body.style.overflow = "hidden";

    if (defaultTab) {
      elements.drawerTabs.forEach((t) => t.classList.remove("active"));
      elements.drawerTabContents.forEach((c) => c.classList.remove("active"));
      const tabEl = Array.from(elements.drawerTabs).find((t) => t.getAttribute("data-tab") === defaultTab);
      const contentEl = document.getElementById(defaultTab);
      if (tabEl) tabEl.classList.add("active");
      if (contentEl) contentEl.classList.add("active");
    }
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

  function updatePATStatus() {
    const pat = getStoredPAT();
    if (pat) {
      elements.patStatusMsg.innerHTML = `<span style="color: #4ade80;">✅ Active: Authenticated (5,000 req/hr)</span>`;
      elements.patInput.value = "••••••••••••••••••••";
    } else {
      elements.patStatusMsg.innerHTML = `<span>Mode: Anonymous (60 req/hr)</span>`;
      elements.patInput.value = "";
    }
  }

  /* ══════════════════════════════════════════════════════════════════════════
     11. STEP-BY-STEP INTERACTIVE ONBOARDING TOUR
     ══════════════════════════════════════════════════════════════════════════ */
  const TOUR_STEPS = [
    {
      target: () => elements.searchForm,
      title: "1. Spotlight Search Bar",
      desc: "Type any GitHub username (e.g. torvalds, shadcn, Somesh-Thakur) or click preset pills to instantly explore live developer profiles.",
      btnText: "Next: Reviewer Hub →",
      position: "bottom",
    },
    {
      target: () => elements.btnOpenReviewer,
      title: "2. Reviewer & Evaluator Hub",
      desc: "Evaluators can open this drawer anytime to inspect task verification checklist, real-time API latency logs, and architecture details.",
      btnText: "Next: GitHub Repo →",
      position: "bottom-right",
    },
    {
      target: () => elements.navGithubLink,
      title: "3. Project Source Code",
      desc: "Click here to inspect the complete open-source repository on GitHub and explore code details.",
      btnText: "🚀 Start Exploring",
      position: "bottom-right",
    },
  ];

  function startTour() {
    state.tourStep = 1;
    elements.tourOverlay.classList.remove("hidden");
    renderTourStep();
  }

  function advanceTour() {
    if (state.tourStep < TOUR_STEPS.length) {
      state.tourStep++;
      renderTourStep();
    } else {
      endTour();
    }
  }

  function endTour() {
    state.tourStep = 0;
    elements.tourOverlay.classList.add("hidden");
    clearTourHighlights();
    try {
      localStorage.setItem(STORAGE_KEY_TOUR, "true");
    } catch {}
  }

  function clearTourHighlights() {
    document.querySelectorAll(".tour-highlight").forEach((el) => el.classList.remove("tour-highlight"));
  }

  function renderTourStep() {
    clearTourHighlights();
    const stepConfig = TOUR_STEPS[state.tourStep - 1];
    if (!stepConfig) return;

    const targetEl = stepConfig.target();
    if (!targetEl) return;

    targetEl.classList.add("tour-highlight");

    elements.tourStepBadge.textContent = `Step ${state.tourStep} of ${TOUR_STEPS.length}`;
    elements.tourTitle.textContent = stepConfig.title;
    elements.tourDesc.textContent = stepConfig.desc;
    elements.btnNextTour.textContent = stepConfig.btnText;

    const rect = targetEl.getBoundingClientRect();
    const tooltip = elements.tourTooltip;
    const arrow = elements.tourArrow;

    let top = 0;
    let left = 0;

    if (stepConfig.position === "bottom") {
      top = rect.bottom + 16;
      left = Math.max(16, rect.left + rect.width / 2 - 160);
      arrow.className = "tour-arrow tour-arrow-top";
    } else if (stepConfig.position === "bottom-right") {
      top = rect.bottom + 16;
      left = Math.min(window.innerWidth - 340, rect.right - 300);
      arrow.className = "tour-arrow tour-arrow-top";
    }

    if (left + 320 > window.innerWidth - 16) {
      left = window.innerWidth - 336;
    }
    if (left < 16) left = 16;

    tooltip.style.top = `${Math.max(10, top)}px`;
    tooltip.style.left = `${Math.max(10, left)}px`;
  }

  /* ══════════════════════════════════════════════════════════════════════════
     12. EVENT LISTENERS & INITIALIZATION
     ══════════════════════════════════════════════════════════════════════════ */
  function bindEvents() {
    // Form Submit
    elements.searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = elements.searchInput.value.trim();
      if (val) performSearch(val, true);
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
        performSearch(state.currentUsername, true);
      }
    });

    // 403 Recovery: Load Offline Demo Profile
    elements.btnErrorDemo.addEventListener("click", () => {
      loadDemoProfile(state.currentUsername || "somesh-thakur");
    });

    // 403 Recovery: Open Token Manager
    elements.btnErrorToken.addEventListener("click", () => {
      openReviewerDrawer("tab-architecture");
      elements.patInput.focus();
    });

    // PAT Manager Save & Clear
    elements.btnSavePat.addEventListener("click", () => {
      const token = elements.patInput.value.trim();
      if (token && !token.startsWith("•••")) {
        setStoredPAT(token);
        updatePATStatus();
        alert("GitHub Token saved! Rate limits increased to 5,000 req/hr.");
        if (state.currentUsername) performSearch(state.currentUsername, true);
      }
    });

    elements.btnClearPat.addEventListener("click", () => {
      setStoredPAT(null);
      updatePATStatus();
      alert("GitHub Token cleared. Switched back to anonymous mode (60 req/hr).");
    });

    // Reviewer Drawer Open / Close
    elements.btnOpenReviewer.addEventListener("click", () => openReviewerDrawer());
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

    // Tour Events
    elements.btnStartTour.addEventListener("click", startTour);
    elements.btnNextTour.addEventListener("click", advanceTour);
    elements.btnSkipTour.addEventListener("click", endTour);
    elements.tourBackdrop.addEventListener("click", advanceTour);

    // Keyboard Shortcuts: ⌘K / Ctrl+K & Escape
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        elements.searchInput.focus();
        elements.searchInput.select();
      }
      if (e.key === "Escape") {
        closeReviewerDrawer();
        endTour();
      }
    });

    // Kbd badge click & OS adaptation
    const kbdHint = document.getElementById("kbd-hint");
    if (kbdHint) {
      const isMac = (navigator.platform && navigator.platform.toUpperCase().indexOf("MAC") >= 0) || (navigator.userAgent && navigator.userAgent.toUpperCase().indexOf("MAC") >= 0);
      kbdHint.textContent = isMac ? "⌘K" : "Ctrl K";
      kbdHint.addEventListener("click", (e) => {
        e.stopPropagation();
        elements.searchInput.focus();
        elements.searchInput.select();
      });
    }
  }

  // Initialize Application
  function init() {
    loadSearchHistory();
    updatePATStatus();
    bindEvents();

    // Default initial preview: somesh-thakur or torvalds
    performSearch("somesh-thakur");

    // Check first-time tour trigger
    try {
      const tourSeen = localStorage.getItem(STORAGE_KEY_TOUR);
      if (!tourSeen) {
        setTimeout(() => {
          startTour();
        }, 600);
      }
    } catch {}
  }

  // Start when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
