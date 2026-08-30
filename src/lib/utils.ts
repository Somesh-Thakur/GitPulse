/** Format large numbers → "1.2k", "184k", "1.5M" */
export function formatCount(count: number): string {
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(1)}M`;
  }
  if (count >= 1_000) {
    const value = count / 1_000;
    return `${value >= 10 ? Math.round(value) : value.toFixed(1)}k`;
  }
  return count.toString();
}

/** ISO date string → "Joined Mar 2005" */
export function formatDate(isoString: string): string {
  const date = new Date(isoString);
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `Joined ${months[date.getMonth()]} ${date.getFullYear()}`;
}

/** Simple UUID-ish ID for telemetry keys */
export function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 9)}`;
}
