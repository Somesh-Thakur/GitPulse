"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Link as LinkIcon,
  Building2,
  Calendar,
  Star,
  Briefcase,
} from "lucide-react";
import { formatCount, formatDate } from "@/lib/utils";
import type { GitHubUser } from "@/lib/types";

interface ProfileCardProps {
  user: GitHubUser;
}

export function ProfileCard({ user }: ProfileCardProps) {
  const blogUrl =
    user.blog && user.blog.startsWith("http")
      ? user.blog
      : user.blog
        ? `https://${user.blog}`
        : null;

  return (
    <motion.div
      className="glass-panel rounded-xl p-8 flex flex-col h-full relative overflow-hidden"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-primary/10 rounded-full blur-[60px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center sm:items-start text-center sm:text-left">
        {/* ── Avatar ── */}
        <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-white/10 mb-6 shadow-[0_8px_32px_rgba(0,0,0,0.25)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={user.avatar_url}
            alt={`${user.name || user.login}'s avatar`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        {/* ── Identity ── */}
        <h2
          className="text-2xl md:text-[32px] font-normal text-on-surface mb-1 leading-[1.2]"
          style={{ letterSpacing: "-0.01em" }}
        >
          {user.name || user.login}
        </h2>
        <p className="font-mono text-[13px] text-outline mb-6 leading-[1.6]">
          @{user.login}
        </p>

        {/* ── Bio ── */}
        {user.bio && (
          <p className="text-base text-on-surface-variant mb-8 leading-relaxed">
            {user.bio}
          </p>
        )}

        {/* ── Stats ── */}
        <div className="flex gap-6 mb-8 border-y border-white/5 py-4 w-full justify-center sm:justify-start">
          <div className="flex flex-col items-center sm:items-start">
            <span className="text-base font-semibold text-on-surface">
              {formatCount(user.followers)}
            </span>
            <span className="text-sm text-outline-variant">Followers</span>
          </div>
          <div className="w-px bg-white/5" />
          <div className="flex flex-col items-center sm:items-start">
            <span className="text-base font-semibold text-on-surface">
              {formatCount(user.following)}
            </span>
            <span className="text-sm text-outline-variant">Following</span>
          </div>
        </div>

        {/* ── Meta rows ── */}
        <div className="flex flex-col gap-3 w-full text-sm">
          {user.location && (
            <div className="flex items-center gap-3 text-secondary hover:text-primary transition-colors group">
              <MapPin
                size={18}
                className="text-outline-variant group-hover:text-primary transition-colors shrink-0"
              />
              <span>{user.location}</span>
            </div>
          )}

          {blogUrl && (
            <a
              href={blogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-secondary hover:text-primary transition-colors group"
            >
              <LinkIcon
                size={18}
                className="text-outline-variant group-hover:text-primary transition-colors shrink-0"
              />
              <span className="truncate">
                {user.blog!.replace(/^https?:\/\//, "")}
              </span>
            </a>
          )}

          {user.company && (
            <div className="flex items-center gap-3 text-secondary hover:text-primary transition-colors group">
              <Building2
                size={18}
                className="text-outline-variant group-hover:text-primary transition-colors shrink-0"
              />
              <span>{user.company}</span>
            </div>
          )}

          <div className="flex items-center gap-3 text-secondary group">
            <Calendar
              size={18}
              className="text-outline-variant shrink-0"
            />
            <span>{formatDate(user.created_at)}</span>
          </div>
        </div>

        {/* ── Highlights ── */}
        <div className="w-full mt-6 pt-6 border-t border-white/5 flex flex-col gap-2.5">
          <span className="text-[11px] font-semibold text-outline-variant tracking-wider uppercase">
            Highlights
          </span>
          <div className="flex flex-wrap gap-2 items-center">
            {/* Purple PRO Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-300 border border-purple-500/25 shadow-[0_0_12px_rgba(168,85,247,0.15)]">
              <Star size={13} className="text-purple-400 fill-purple-400/30" />
              <span>PRO</span>
            </div>

            {/* Conditionally Displayed Available for Hire Badge */}
            {user.hireable && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/25 shadow-[0_0_12px_rgba(16,185,129,0.15)]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <Briefcase size={12} className="text-emerald-400" />
                <span>Available for Hire</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
