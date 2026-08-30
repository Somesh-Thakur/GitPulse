# GitPulse ⚡

> **Explore the Open Source Graph.** A high-end GitHub Profile & Repository Explorer built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lucide React. Designed following the Apple-inspired "Precision & Material" developer aesthetic.

![GitPulse Banner](https://raw.githubusercontent.com/Somesh-Thakur/GitPulse/main/public/banner.png)

---

## ✨ Features

- 🔍 **Spotlight Search**: Real-time username search with 600ms debounce, submit button, `⌘K` / `Ctrl+K` keyboard shortcut, quick presets (`torvalds`, `shadcn`, `leerob`), and local search history.
- 👤 **Developer Profile Card**: High-contrast glassmorphic card showcasing avatar with glowing border, display name, `@username`, bio, followers/following counts, location, website/blog, company, and joined date.
- 🌟 **Highlights & Badges**: Distinct purple **PRO** badge with star glow and live **Available for Hire** status indicator.
- 🔥 **Activity Heatmap**: 52-week contribution calendar rendered with the dark-mode emerald green palette (`#10b981`), interactive date/commit count tooltips, and `Less [dots] More` scale.
- 📦 **Recent Repositories Grid**: Top 5 public repositories sorted by latest push date with language color dots, star counts, fork counts, visibility badges, and external repository links.
- 🛡️ **Error Boundaries & Shimmer**: Dedicated Apple-aesthetic **404 User Not Found** card, **403 Rate Limit** card with actionable recovery buttons, and 1:1 skeleton shimmer loaders.
- 📋 **Built-in Reviewer Hub**: Interactive slide-over modal for evaluators containing:
  1. **Task Checklist**: Real-time verification of all task requirements with status badges.
  2. **API Telemetry**: Live log table displaying endpoint URLs, HTTP status codes, latency in ms, and remaining GitHub API rate-limit headers (`X-RateLimit-Remaining`).
  3. **Architecture & Pipeline**: Complete component hierarchy, data flow overview, and rate-limit mitigation strategy.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with 47 Custom Material Tokens
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: Inter & JetBrains Mono

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17+ or later
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/Somesh-Thakur/GitPulse.git

# Navigate into the project directory
cd GitPulse

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to explore GitPulse.

---

## 🏗️ Building for Production

```bash
# Build the optimized production bundle
npm run build

# Start the production server
npm run start
```

---

## 🌐 Deployment

GitPulse is configured for 1-click deployment on [Vercel](https://vercel.com/):

```bash
npx vercel
```

---

## 📄 License

MIT © [Somesh Thakur](https://github.com/Somesh-Thakur)
