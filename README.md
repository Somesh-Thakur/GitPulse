<div align="center">

  # ⚡ GitPulse
  ### Explore the Open Source Graph with Apple-Grade Precision

  <p align="center">
    A high-performance, minimalist GitHub Profile & Repository Explorer engineered with <strong>HTML5</strong>, <strong>CSS3</strong>, and <strong>Vanilla JavaScript (Fetch API)</strong>. Built with translucent glassmorphic surfaces, tactile micro-interactions, live activity heatmaps, and built-in reviewer transparency.
  </p>

  <p align="center">
    <a href="https://github.com/Somesh-Thakur/GitPulse/stargazers"><img src="https://img.shields.io/github/stars/Somesh-Thakur/GitPulse?style=for-the-badge&logo=star&logoColor=white&color=adc6ff&labelColor=131315" alt="GitHub Stars"></a>
    <a href="https://github.com/Somesh-Thakur/GitPulse/network/members"><img src="https://img.shields.io/github/forks/Somesh-Thakur/GitPulse?style=for-the-badge&logo=git&logoColor=white&color=c6c6c7&labelColor=131315" alt="GitHub Forks"></a>
    <a href="https://github.com/Somesh-Thakur/GitPulse/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge&logoColor=white&labelColor=131315" alt="License"></a>
    <img src="https://img.shields.io/badge/Tools-HTML5%20%7C%20CSS3%20%7C%20JS-f59e0b?style=for-the-badge&logoColor=white&labelColor=131315" alt="Pure Web Tech">
    <img src="https://img.shields.io/badge/Dependencies-Zero-3b82f6?style=for-the-badge&logoColor=white&labelColor=131315" alt="Zero Dependencies">
  </p>

  <p align="center">
    <a href="https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FSomesh-Thakur%2FGitPulse">
      <img src="https://vercel.com/button" alt="Deploy with Vercel" />
    </a>
  </p>

</div>

---

## 💎 Core Highlights

| Feature | Technical Specification |
| :--- | :--- |
| **🔍 Spotlight Search** | Real-time username lookup with **500ms debounce**, `⌘K` / `Ctrl+K` shortcut, instant presets (`torvalds`, `shadcn`, `leerob`), and local history. |
| **🧭 Interactive Tour** | 3-step animated onboarding tour highlighting Search, Reviewer Hub, and Repository link. |
| **👤 Developer Card** | Monochromatic avatar glow, bio, follower metrics, location, blog/website link, company, and join date. |
| **🌟 Highlights & Badges** | Violet-tinted **PRO** status badge and live **Available for Hire** pulse indicator (`user.hireable`). |
| **🔥 Real Activity Heatmap** | 52-week contribution calendar in dark-mode **emerald green** (`#10b981`) with real-time commit counts and interactive hover tooltips. |
| **📦 Curation Grid** | Top 5 recent repositories sorted by push date with stars, forks, language badges, and direct GitHub links. |
| **🛡️ Resilient Error States** | Apple-grade **404 User Not Found** and **403 Rate Limit** recovery cards, paired with 1:1 skeleton shimmer placeholders. |
| **📋 Reviewer Hub** | Slide-over drawer with **20 verified requirement checks**, real-time **API telemetry** (latency, status, rate-limit headers), and architecture map. |

---

## 🏛️ System Architecture

```
GitPulse/
├── index.html       # Single-page semantic HTML5 markup & tour overlays
├── style.css        # Precision & Material CSS design system & shimmer keyframes
├── app.js           # Fetch API layer, state machine, real heatmap & tour engine
├── README.md        # Project documentation
└── LICENSE          # MIT Open Source License
```

```
[ User Input / ⌘K ] ──► [ 500ms Debounce / Form Submit ]
                                │
                        [ Native Fetch API ]
                                │
               ┌────────────────┴────────────────┐
               ▼                                 ▼
      GET /users/{username}            GET /users/{username}/repos
               │                                 │
               └────────────────┬────────────────┘
                                │
                  [ Telemetry Logger (Status/Latency) ]
                                │
         ┌──────────────────────┼──────────────────────┐
         ▼                      ▼                      ▼
  [ Success State ]      [ 404 Not Found ]     [ 403 Rate Limit ]
   - Profile Card         - Recovery Card       - Backoff Message
   - Real Heatmap         - Retry Action        - Telemetry Log
   - Repositories Grid
```

---

## ⚡ Getting Started Locally

Because GitPulse is engineered strictly with native web standards, **no compilers, node_modules, or npm dependencies are required**:

```bash
# 1. Clone the repository
git clone https://github.com/Somesh-Thakur/GitPulse.git
cd GitPulse

# 2. Open index.html directly in any modern web browser or live server
```

---

## 🚀 How to Deploy on Vercel

### 1-Click Instant Deployment (Recommended)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FSomesh-Thakur%2FGitPulse)

### Via Vercel Web Dashboard
1. Go to **[vercel.com](https://vercel.com/)** and sign in with GitHub.
2. Click **"Add New..."** → **"Project"**.
3. Under **"Import Git Repository"**, select **`GitPulse`** and click **"Import"**.
4. Set **Framework Preset** to **"Other"** (Static HTML/CSS/JS).
5. Click **"Deploy"**. Your app will be live within seconds with a free production URL.

---

## ⚖️ License

Distributed under the **MIT License**. See `LICENSE` for more information.

<div align="center">
  <sub>Crafted with precision by <a href="https://github.com/Somesh-Thakur">Somesh Thakur</a></sub>
</div>
