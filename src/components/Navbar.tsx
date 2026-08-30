"use client";

import { ClipboardCheck, Github } from "lucide-react";

interface NavbarProps {
  onOpenReviewerHub: () => void;
}

export function Navbar({ onOpenReviewerHub }: NavbarProps) {
  return (
    <nav className="bg-surface/80 backdrop-blur-xl fixed top-0 w-full border-b border-white/10 shadow-2xl flex justify-between items-center h-16 px-6 md:px-10 z-50 transition-all">
      {/* ── Brand ── */}
      <div className="flex items-center gap-2.5">
        {/* GitPulse logo — pulse wave merging into git branch nodes */}
        <svg
          className="shrink-0"
          fill="none"
          height="24"
          viewBox="0 0 28 24"
          width="28"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2 12C2 12 3.5 12 4.5 12C5.5 12 6 8 7 8C8 8 8.5 16 9.5 16C10.5 16 11 12 12 12H17"
            stroke="url(#gp-grad)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <circle cx="17" cy="8" r="2" stroke="url(#gp-grad)" strokeWidth="2" />
          <circle
            cx="17"
            cy="16"
            r="2"
            stroke="url(#gp-grad)"
            strokeWidth="2"
          />
          <circle
            cx="21"
            cy="12"
            r="1.5"
            stroke="url(#gp-grad)"
            strokeWidth="2"
          />
          <path d="M17 10V14" stroke="url(#gp-grad)" strokeWidth="2" />
          <path
            d="M17 14C18.5 14 19.5 13 21 12"
            stroke="url(#gp-grad)"
            strokeWidth="2"
          />
          <defs>
            <linearGradient
              id="gp-grad"
              x1="2"
              y1="12"
              x2="21"
              y2="12"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#adc6ff" />
              <stop offset="1" stopColor="#c6c6c7" />
            </linearGradient>
          </defs>
        </svg>

        <span
          className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#adc6ff] to-[#c6c6c7]"
          style={{ letterSpacing: "-0.03em" }}
        >
          GitPulse
        </span>
      </div>

      {/* ── Actions ── */}
      <div className="flex items-center gap-1 text-on-surface-variant">
        <button
          onClick={onOpenReviewerHub}
          className="hover:text-on-surface hover:bg-white/5 px-3 py-2 rounded-lg transition-colors flex items-center gap-2 text-sm active:scale-95"
          title="Open Reviewer Hub"
        >
          <ClipboardCheck size={18} />
          <span className="hidden md:inline font-medium">Reviewer Hub</span>
        </button>

        <a
          href="https://github.com/Somesh-Thakur/GitPulse"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-on-surface hover:bg-white/5 p-2 rounded-lg transition-colors active:scale-95"
          title="GitPulse GitHub Repository"
        >
          <Github size={18} />
        </a>
      </div>
    </nav>
  );
}
