import type { GitHubUser, GitHubRepo, ApiLog } from "./types";
import { generateId } from "./utils";

/* ── Custom error with telemetry attached ── */

export class GitHubApiError extends Error {
  status: number;
  log: ApiLog;

  constructor(status: number, message: string, log: ApiLog) {
    super(message);
    this.name = "GitHubApiError";
    this.status = status;
    this.log = log;
  }
}

/* ── Internal fetch wrapper that captures telemetry ── */

async function fetchWithTelemetry(
  url: string,
): Promise<{ data: unknown; log: ApiLog }> {
  const start = performance.now();
  const id = generateId();
  const endpoint = url.replace("https://api.github.com", "");

  const response = await fetch(url, {
    headers: { Accept: "application/vnd.github.v3+json" },
  });

  const duration = Math.round(performance.now() - start);

  const log: ApiLog = {
    id,
    endpoint,
    status: response.status,
    duration,
    rateLimitRemaining: response.headers.get("X-RateLimit-Remaining"),
    rateLimitReset: response.headers.get("X-RateLimit-Reset"),
    timestamp: new Date(),
  };

  if (!response.ok) {
    if (response.status === 404) {
      throw new GitHubApiError(404, "User not found", log);
    }
    if (response.status === 403) {
      throw new GitHubApiError(403, "API rate limit exceeded", log);
    }
    throw new GitHubApiError(
      response.status,
      `GitHub API error (${response.status})`,
      log,
    );
  }

  const data: unknown = await response.json();
  return { data, log };
}

/* ── Public API ── */

export async function fetchGitHubUser(
  username: string,
): Promise<{ user: GitHubUser; log: ApiLog }> {
  const { data, log } = await fetchWithTelemetry(
    `https://api.github.com/users/${encodeURIComponent(username)}`,
  );
  return { user: data as GitHubUser, log };
}

export async function fetchGitHubRepos(
  username: string,
): Promise<{ repos: GitHubRepo[]; log: ApiLog }> {
  const { data, log } = await fetchWithTelemetry(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=5`,
  );
  return { repos: data as GitHubRepo[], log };
}
