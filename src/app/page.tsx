"use client";

import { useState, useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { SearchBar } from "@/components/SearchBar";
import { ProfileCard } from "@/components/ProfileCard";
import { RepoList } from "@/components/RepoList";
import { SkeletonLoader } from "@/components/SkeletonLoader";
import { ErrorState } from "@/components/ErrorState";
import { ReviewerHub } from "@/components/ReviewerHub";
import {
  fetchGitHubUser,
  fetchGitHubRepos,
  GitHubApiError,
} from "@/lib/github";
import type {
  GitHubUser,
  GitHubRepo,
  ApiLog,
  AppStatus,
  ErrorType,
} from "@/lib/types";

/* ── Constants ── */
const HISTORY_KEY = "gitpulse-search-history";
const MAX_HISTORY = 5;

/* ── Page component ── */
export default function HomePage() {
  /* State */
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [status, setStatus] = useState<AppStatus>("idle");
  const [errorType, setErrorType] = useState<ErrorType | null>(null);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [apiLogs, setApiLogs] = useState<ApiLog[]>([]);
  const [reviewerHubOpen, setReviewerHubOpen] = useState(false);
  const [lastSearchedUsername, setLastSearchedUsername] = useState("");

  /* ── Hydrate search history from localStorage ── */
  useEffect(() => {
    try {
      const stored = localStorage.getItem(HISTORY_KEY);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (Array.isArray(parsed)) setSearchHistory(parsed as string[]);
      }
    } catch {
      /* localStorage may be unavailable */
    }
  }, []);

  /* ── Persist search history ── */
  const saveHistory = useCallback((username: string) => {
    setSearchHistory((prev) => {
      const updated = [username, ...prev.filter((h) => h !== username)].slice(
        0,
        MAX_HISTORY,
      );
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      } catch {
        /* ignore */
      }
      return updated;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setSearchHistory([]);
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  /* ── Search handler ── */
  const handleSearch = useCallback(
    async (username: string) => {
      if (!username.trim()) return;

      const trimmed = username.trim().toLowerCase();
      setLastSearchedUsername(trimmed);
      setStatus("loading");
      setErrorType(null);
      setUser(null);
      setRepos([]);

      try {
        const [userResult, reposResult] = await Promise.all([
          fetchGitHubUser(trimmed),
          fetchGitHubRepos(trimmed),
        ]);

        setUser(userResult.user);
        setRepos(reposResult.repos);
        setApiLogs((prev) =>
          [userResult.log, reposResult.log, ...prev].slice(0, 20),
        );
        setStatus("success");
        saveHistory(trimmed);
      } catch (error) {
        if (error instanceof GitHubApiError) {
          setApiLogs((prev) => [error.log, ...prev].slice(0, 20));

          if (error.status === 404) {
            setErrorType("not-found");
          } else if (error.status === 403) {
            setErrorType("rate-limit");
          } else {
            setErrorType("generic");
          }
        } else {
          setErrorType("generic");
        }
        setStatus("error");
      }
    },
    [saveHistory],
  );

  /* ── Render ── */
  return (
    <div className="min-h-screen bg-background">
      <Navbar onOpenReviewerHub={() => setReviewerHubOpen(true)} />

      <main className="max-w-container mx-auto px-4 sm:px-6 md:px-10 pt-28 md:pt-32 pb-10 flex flex-col gap-12 md:gap-16">
        {/* Hero search */}
        <SearchBar
          onSearch={handleSearch}
          searchHistory={searchHistory}
          onClearHistory={clearHistory}
        />

        {/* Dynamic content area */}
        <AnimatePresence mode="wait">
          {/* Loading */}
          {status === "loading" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <SkeletonLoader />
            </motion.div>
          )}

          {/* Error */}
          {status === "error" && errorType && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ErrorState
                type={errorType}
                username={lastSearchedUsername}
                onRetry={() => handleSearch(lastSearchedUsername)}
              />
            </motion.div>
          )}

          {/* Success */}
          {status === "success" && user && (
            <motion.section
              key="success"
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="lg:col-span-4">
                <ProfileCard user={user} />
              </div>
              <div className="lg:col-span-8">
                <RepoList
                  repos={repos}
                  username={user.login}
                  totalRepos={user.public_repos}
                />
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Reviewer Hub drawer */}
      <ReviewerHub
        isOpen={reviewerHubOpen}
        onClose={() => setReviewerHubOpen(false)}
        apiLogs={apiLogs}
      />
    </div>
  );
}
