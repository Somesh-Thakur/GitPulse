/* ── GitHub API response types ── */

export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  followers: number;
  following: number;
  location: string | null;
  blog: string | null;
  company: string | null;
  created_at: string;
  public_repos: number;
  html_url: string;
  twitter_username: string | null;
  hireable: boolean | null;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  visibility: string;
  pushed_at: string;
}

/* ── Application types ── */

export interface ApiLog {
  id: string;
  endpoint: string;
  status: number;
  duration: number;
  rateLimitRemaining: string | null;
  rateLimitReset: string | null;
  timestamp: Date;
}

export type AppStatus = "idle" | "loading" | "success" | "error";
export type ErrorType = "not-found" | "rate-limit" | "generic";
