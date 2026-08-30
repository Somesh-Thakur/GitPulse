<div align="center">

  <img src="https://raw.githubusercontent.com/Somesh-Thakur/GitPulse/main/public/logo.png" alt="GitPulse Logo" width="120" style="border-radius: 24px; margin-bottom: 16px;" />

  # ⚡ GitPulse
  ### Explore the Open Source Graph with Apple-Grade Precision

  <p align="center">
    A high-performance, minimalist GitHub Profile & Repository Explorer engineered strictly with <strong>HTML5</strong>, <strong>CSS3</strong>, and <strong>Vanilla JavaScript (Fetch API)</strong>. Built with translucent glassmorphic surfaces, tactile micro-interactions, and integrated reviewer transparency.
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

## 📸 Interface Preview

<div align="center">
  <img src="https://raw.githubusercontent.com/Somesh-Thakur/GitPulse/main/public/banner.png" alt="GitPulse Main Dashboard" width="100%" style="border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 20px 50px rgba(0,0,0,0.5);" />
</div>

<br/>

<div align="center">
  <table>
    <tr>
      <td width="50%" align="center">
        <strong>⚡ Shimmer Loading State</strong><br/><br/>
        <img src="https://raw.githubusercontent.com/Somesh-Thakur/GitPulse/main/public/loading.png" alt="Loading State" width="100%" style="border-radius: 8px; border: 1px solid rgba(255,255,255,0.08);" />
      </td>
      <td width="50%" align="center">
        <strong>🚫 404 User Not Found State</strong><br/><br/>
        <img src="https://raw.githubusercontent.com/Somesh-Thakur/GitPulse/main/public/error_404.png" alt="404 Error State" width="100%" style="border-radius: 8px; border: 1px solid rgba(255,255,255,0.08);" />
      </td>
    </tr>
  </table>
</div>

---

## 💎 Key Features

- 🔍 **Spotlight Search**: Real-time username lookup with 500ms debounce, `⌘K` / `Ctrl+K` shortcut, instant presets (`torvalds`, `shadcn`, `leerob`), and local search history.
- 👤 **Developer Profile Card**: Avatar with glowing border, display name, `@username`, bio, follower/following counts, location, website/blog, company, and joined date.
- 🌟 **Highlights & Badges**: Purple **PRO** badge with star glow and live **Available for Hire** status badge (`user.hireable`).
- 🔥 **52-Week Activity Heatmap**: Contribution calendar in dark-mode **emerald green** (`#10b981`) with hover tooltips and dynamic legend scale.
- 📦 **Recent Repositories Grid**: Top 5 public repositories sorted by latest push date with language color dots, star counts, fork counts, and direct GitHub links.
- 🛡️ **Error States & Shimmer**: Dedicated **404 User Not Found** card, **403 Rate Limit** card, and pure CSS skeleton shimmer loading placeholders.
- 📋 **Built-in Reviewer Hub**: Slide-over drawer with 20 verified requirement checks, live **API telemetry log** (latency, status, `X-RateLimit-Remaining` headers), and architecture map.

---

## 🛠️ Tech Stack & Constraints

- **Markup**: Semantic HTML5 (No frameworks)
- **Styling**: Vanilla CSS3 with Precision & Material Design Tokens & Glassmorphism
- **Scripting**: Pure Vanilla JavaScript (ES6+ modular code, Strict Mode)
- **Networking**: Native JavaScript `fetch()` API with async/await & telemetry logging
- **Storage**: Browser `localStorage` for last 5 searches persistence

---

## 📁 Repository Structure

```
GitPulse/
├── index.html       # Single-page semantic HTML structure & components
├── style.css        # Precision & Material CSS design system & shimmer
├── app.js           # Fetch API client, state machine, DOM renderer
├── README.md        # Documentation with preview assets
├── LICENSE          # MIT License
└── public/
    ├── banner.png   # Dashboard UI preview banner
    ├── logo.png     # Brand identity mark
    ├── loading.png  # Shimmer skeleton preview
    └── error_404.png# 404 error state preview
```

---

## ⚡ Getting Started Locally

Because GitPulse is built with pure web technologies, **no build step, compilers, or npm packages are required**:

```bash
# 1. Clone the repository
git clone https://github.com/Somesh-Thakur/GitPulse.git
cd GitPulse

# 2. Open index.html directly in any web browser or use Live Server
```

---

## 🚀 How to Deploy on Vercel

### Method 1: Instant 1-Click Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FSomesh-Thakur%2FGitPulse)

---

### Method 2: Vercel Web Dashboard
1. Go to **[vercel.com](https://vercel.com/)** and log in with your GitHub account.
2. Click **"Add New..."** → **"Project"**.
3. Under **"Import Git Repository"**, select **`GitPulse`** and click **"Import"**.
4. Set **Framework Preset** to **"Other"** (Static HTML/CSS/JS).
5. Click **"Deploy"**. Vercel will instantly publish your site with a free SSL production URL.

---

## ⚖️ License

Distributed under the **MIT License**. See `LICENSE` for more information.

<div align="center">
  <sub>Crafted with precision by <a href="https://github.com/Somesh-Thakur">Somesh Thakur</a></sub>
</div>
