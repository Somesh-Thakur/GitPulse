"use client";

import { motion } from "framer-motion";
import {
  UserX,
  ShieldAlert,
  AlertTriangle,
  ArrowLeft,
  RotateCcw,
} from "lucide-react";
import type { ErrorType } from "@/lib/types";

interface ErrorStateProps {
  type: ErrorType;
  username?: string;
  onRetry: () => void;
}

const errorConfig: Record<
  ErrorType,
  {
    icon: typeof UserX;
    code: string;
    title: string;
    description: string;
    errorCode: string;
  }
> = {
  "not-found": {
    icon: UserX,
    code: "404",
    title: "User not found",
    description:
      "The developer profile you are looking for does not exist or has been removed from this repository network.",
    errorCode: "ERR_USER_NOT_FOUND",
  },
  "rate-limit": {
    icon: ShieldAlert,
    code: "403",
    title: "Rate limit exceeded",
    description:
      "The GitHub API rate limit has been exceeded. Unauthenticated requests are limited to 60 per hour. Please wait a few minutes and try again.",
    errorCode: "ERR_RATE_LIMIT_EXCEEDED",
  },
  generic: {
    icon: AlertTriangle,
    code: "Error",
    title: "Something went wrong",
    description:
      "An unexpected error occurred while fetching the profile. Please check your connection and try again.",
    errorCode: "ERR_UNKNOWN",
  },
};

export function ErrorState({ type, username, onRetry }: ErrorStateProps) {
  const config = errorConfig[type];
  const Icon = config.icon;

  return (
    <motion.div
      className="flex items-center justify-center min-h-[400px] relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
        <div className="w-[400px] h-[400px] bg-primary rounded-full blur-[120px] mix-blend-screen" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full">
        {/* Icon */}
        <div className="mb-8 p-4 rounded-full bg-surface-container-highest border border-white/5 shadow-sm text-on-surface-variant">
          <Icon size={48} strokeWidth={1.5} />
        </div>

        {/* Code */}
        <h1
          className="text-5xl font-light text-on-surface tracking-tight mb-2"
          style={{ letterSpacing: "-0.02em" }}
        >
          {config.code}
        </h1>

        {/* Title */}
        <h2
          className="text-xl md:text-2xl text-on-surface-variant mb-4 font-light"
          style={{ letterSpacing: "-0.01em" }}
        >
          {config.title}
        </h2>

        {/* Description */}
        <p className="text-base text-on-surface-variant/70 mb-10 max-w-sm">
          {config.description}
        </p>

        {/* Actions */}
        <div className="flex gap-4 justify-center w-full">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="px-6 py-2 rounded-full bg-[#1c1c1e] text-on-surface text-sm border border-white/10 hover:bg-[#2c2c2e] hover:border-white/20 transition-all active:scale-95 flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Go Back
          </button>
          <button
            onClick={onRetry}
            className="px-6 py-2 rounded-full bg-[#1c1c1e] text-on-surface text-sm border border-white/10 hover:bg-[#2c2c2e] hover:border-white/20 transition-all active:scale-95 flex items-center gap-2"
          >
            <RotateCcw size={16} />
            Retry
          </button>
        </div>

        {/* Monospace readout */}
        <div className="mt-16 font-mono text-[13px] text-on-surface-variant/40 flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${type === "rate-limit" ? "bg-tertiary/50" : "bg-error/50"}`}
          />
          {config.errorCode}
          {username ? `_@${username.toUpperCase()}` : ""}
        </div>
      </div>
    </motion.div>
  );
}
