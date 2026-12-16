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
