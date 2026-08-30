<div align="center">

  <img src="https://raw.githubusercontent.com/Somesh-Thakur/GitPulse/main/public/logo.png" alt="GitPulse Logo" width="120" style="border-radius: 24px; margin-bottom: 16px;" />

  # ⚡ GitPulse
  ### Explore the Open Source Graph with Apple-Grade Precision

  <p align="center">
    A high-performance, minimalist GitHub Profile & Repository Explorer engineered with <strong>Next.js 14 App Router</strong>, <strong>TypeScript</strong>, and <strong>Tailwind CSS</strong>. Crafted with translucent glassmorphic surfaces, tactile micro-interactions, and built-in reviewer transparency.
  </p>

  <p align="center">
    <a href="https://github.com/Somesh-Thakur/GitPulse/stargazers"><img src="https://img.shields.io/github/stars/Somesh-Thakur/GitPulse?style=for-the-badge&logo=star&logoColor=white&color=adc6ff&labelColor=131315" alt="GitHub Stars"></a>
    <a href="https://github.com/Somesh-Thakur/GitPulse/network/members"><img src="https://img.shields.io/github/forks/Somesh-Thakur/GitPulse?style=for-the-badge&logo=git&logoColor=white&color=c6c6c7&labelColor=131315" alt="GitHub Forks"></a>
    <a href="https://github.com/Somesh-Thakur/GitPulse/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge&logoColor=white&labelColor=131315" alt="License"></a>
    <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-14.2-000000?style=for-the-badge&logo=next.js&logoColor=white&labelColor=131315" alt="Next.js"></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-Strict-3178c6?style=for-the-badge&logo=typescript&logoColor=white&labelColor=131315" alt="TypeScript"></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=131315" alt="Tailwind CSS"></a>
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

## 💎 Core Highlights

| Feature | Description |
| :--- | :--- |
| **🔍 Spotlight Search** | Real-time username lookup with **600ms debounce**, `⌘K` / `Ctrl+K` shortcut, instant presets (`torvalds`, `shadcn`, `leerob`), and local history. |
| **👤 Developer Card** | Monochromatic avatar glow, bio, follower metrics, location, blog/website link, company, and join date. |
| **🌟 Highlights & Badges** | Violet-tinted **PRO** status badge and live **Available for Hire** pulse indicator (`user.hireable`). |
| **🔥 52-Week Heatmap** | Interactive contribution calendar in dark-mode **emerald green** (`#10b981`) with hover tooltips and dynamic legend. |
| **📦 Curation Grid** | Top 5 recent repositories sorted by push date with stars, forks, language badges, and direct GitHub links. |
| **🛡️ Resilient States** | Apple-grade **404 User Not Found** and **403 Rate Limit** recovery cards, paired with 1:1 skeleton shimmer placeholders. |
| **📋 Reviewer Hub** | Slide-over drawer with **18+ verified requirement checks**, real-time **API telemetry** (latency, status, rate-limit headers), and architecture map. |

---

## 🏛️ System Architecture

```
src/
├── app/
│   ├── layout.tsx              # Root HTML shell & typography (Inter + JetBrains Mono)
│   ├── globals.css             # Glassmorphic utilities & GPU-accelerated shimmer
│   └── page.tsx                # Central client orchestrator & state machine
├── components/
│   ├── Navbar.tsx              # Fixed top glass bar with SVG pulse logo & Reviewer Hub trigger
│   ├── SearchBar.tsx           # Spotlight search input with ⌘K shortcut & preset pills
│   ├── ProfileCard.tsx         # Developer card with bio, metrics & Highlights badges
│   ├── ContributionHeatmap.tsx # 52-week emerald activity calendar with interactive tooltips
│   ├── RepoList.tsx            # Top 5 pinned/recent repositories grid
│   ├── SkeletonLoader.tsx      # Exact 1:1 shimmer skeleton during fetch lifecycle
│   ├── ErrorState.tsx          # 404 & 403 error states with quick retry/back actions
│   └── ReviewerHub.tsx         # Evaluator drawer (Checklist, API Telemetry, Architecture)
└── lib/
    ├── github.ts               # Resilient GitHub REST API client with telemetry capture
    ├── types.ts                # TypeScript strict interfaces (User, Repo, ApiLog, State)
    ├── languageColors.ts       # 35+ programming language color dots mapping
    └── utils.ts                # formatCount, formatDate, and ID generation utilities
```

---

## ⚡ Getting Started Locally

### 1. Clone the repository
```bash
git clone https://github.com/Somesh-Thakur/GitPulse.git
cd GitPulse
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### 4. Build for production
```bash
npm run build
npm run start
```

---

## 🚀 How to Deploy on Vercel

### Method 1: 1-Click Instant Deployment (Recommended)
Click the button below to deploy your own instance of GitPulse to Vercel in under 60 seconds:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FSomesh-Thakur%2FGitPulse)

---

### Method 2: Vercel Dashboard (Web UI)
1. Go to **[vercel.com](https://vercel.com/)** and sign in with your GitHub account.
2. Click **"Add New..."** → **"Project"**.
3. Under **"Import Git Repository"**, search for `GitPulse` and click **"Import"**.
4. Leave all default settings unchanged:
   - **Framework Preset**: `Next.js`
   - **Root Directory**: `./`
   - **Build Command**: `next build`
   - **Output Directory**: `.next`
5. Click **"Deploy"**. Vercel will automatically build and assign a free production URL (e.g., `https://gitpulse-somesh.vercel.app`).

---

### Method 3: Vercel CLI (Terminal)
```bash
# 1. Install Vercel CLI globally
npm i -g vercel

# 2. Inside the project folder, run:
vercel

# 3. For production release:
vercel --prod
```

---

## ⚖️ License

Distributed under the **MIT License**. See `LICENSE` for more information.

<div align="center">
  <sub>Crafted with precision by <a href="https://github.com/Somesh-Thakur">Somesh Thakur</a></sub>
</div>
