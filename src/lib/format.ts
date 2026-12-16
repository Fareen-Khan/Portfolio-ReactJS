const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
});

/** e.g. "Jan 2024 – Present" */
export function formatDateRange(start: Date, end?: Date): string {
  return `${monthYear.format(start)} – ${end ? monthYear.format(end) : "Present"}`;
}
