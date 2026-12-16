const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** e.g. "jul 25" */
export function formatMonthYear(date: Date): string {
  return `${MONTHS[date.getUTCMonth()]} ${String(date.getUTCFullYear()).slice(-2)}`;
}

/** Whole months between two dates, counting the end date's month as worked. */
export function monthsBetween(start: Date, end: Date): number {
  const months =
    (end.getUTCFullYear() - start.getUTCFullYear()) * 12 +
    (end.getUTCMonth() - start.getUTCMonth()) +
    1;
  return Math.max(1, months);
}

/** e.g. "1y 3m", "4m", "2y" */
export function formatDuration(start: Date, end: Date): string {
  const total = monthsBetween(start, end);
  const years = Math.floor(total / 12);
  const months = total % 12;
  return [years ? `${years}y` : "", months || !years ? `${months}m` : ""].filter(Boolean).join(" ");
}
