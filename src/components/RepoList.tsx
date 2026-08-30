"use client";

import { motion } from "framer-motion";
import { Star, GitFork, ExternalLink, Globe, ArrowUpRight } from "lucide-react";
import { formatCount } from "@/lib/utils";
import { languageColors } from "@/lib/languageColors";
import { ContributionHeatmap } from "@/components/ContributionHeatmap";
import type { GitHubRepo } from "@/lib/types";

interface RepoListProps {
  repos: GitHubRepo[];
  username: string;
  totalRepos: number;
}

export function RepoList({ repos, username, totalRepos }: RepoListProps) {
  const remaining = Math.max(0, totalRepos - repos.length);

  return (
    <div className="flex flex-col gap-6">
      {/* ── Contribution Activity Heatmap ── */}
      <ContributionHeatmap username={username} />

      {/* ── Header ── */}
      <div className="flex justify-between items-end mb-2">
        <h3 className="text-xl md:text-2xl font-semibold text-on-surface">
          Recent Repositories
        </h3>
        <a
          href={`https://github.com/${username}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-primary hover:text-primary-fixed-dim transition-colors flex items-center gap-1"
        >
          View all <ArrowUpRight size={14} />
        </a>
      </div>

      {/* ── Grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {repos.map((repo, index) => (
          <motion.a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-substrate rounded-lg p-6 hover:bg-surface-container-high/50 transition-all border border-white/5 hover:border-white/10 group cursor-pointer flex flex-col h-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.08 }}
          >
            {/* Title row */}
            <div className="flex items-start justify-between mb-3 gap-2">
              <span className="text-base font-semibold text-primary group-hover:underline decoration-white/20 underline-offset-4 truncate">
                {repo.name}
              </span>
              <span className="text-outline-variant text-[11px] border border-white/10 rounded px-1.5 py-0.5 flex items-center gap-1 shrink-0">
                <Globe size={11} />
                {repo.visibility}
              </span>
            </div>

            {/* Description */}
            {repo.description ? (
              <p className="text-sm text-on-surface-variant mb-6 flex-grow line-clamp-2">
                {repo.description}
              </p>
            ) : (
              <div className="flex-grow" />
            )}

            {/* Footer metrics */}
            <div className="flex items-center gap-4 font-mono text-[12px] text-outline mt-auto">
              {repo.language && (
                <div className="flex items-center gap-1.5">
                  <div
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{
                      backgroundColor:
                        languageColors[repo.language] || "#8b90a0",
                    }}
                  />
                  <span>{repo.language}</span>
                </div>
              )}
              <div className="flex items-center gap-1 hover:text-primary transition-colors">
                <Star size={13} />
                <span>{formatCount(repo.stargazers_count)}</span>
              </div>
              <div className="flex items-center gap-1 hover:text-primary transition-colors">
                <GitFork size={13} />
                <span>{formatCount(repo.forks_count)}</span>
              </div>
            </div>
          </motion.a>
        ))}

        {/* ── "View more" CTA card ── */}
        {remaining > 0 && (
          <motion.a
            href={`https://github.com/${username}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-substrate rounded-lg p-6 hover:bg-surface-container-high/50 transition-all border border-dashed border-white/10 hover:border-white/20 group cursor-pointer flex flex-col items-center justify-center text-center min-h-[140px]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: repos.length * 0.08 }}
          >
            <ExternalLink
              size={28}
              className="mb-2 text-outline-variant group-hover:text-on-surface transition-colors"
              strokeWidth={1.5}
            />
            <span className="text-sm text-outline-variant group-hover:text-on-surface transition-colors">
              View {remaining} more repositories
            </span>
          </motion.a>
        )}
      </div>
    </div>
  );
}
