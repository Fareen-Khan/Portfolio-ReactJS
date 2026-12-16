const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** e.g. "jul 25" */
export function formatMonthYear(date: Date): string {
  return `${MONTHS[date.getUTCMonth()]} ${String(date.getUTCFullYear()).slice(-2)}`;
}

/** e.g. "2023 — 24", or just "2022" when both ends fall in the same year. */
export function formatYearRange(start: Date, end: Date): string {
  const a = start.getUTCFullYear();
  const b = end.getUTCFullYear();
  return a === b ? String(a) : `${a} — ${String(b).slice(-2)}`;
}

/** e.g. "just now", "12m ago", "3h ago", "2d ago" */
export function formatAgo(timestamp: number, now = Date.now()): string {
  const mins = Math.max(0, Math.round((now - timestamp) / 60000));
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}
