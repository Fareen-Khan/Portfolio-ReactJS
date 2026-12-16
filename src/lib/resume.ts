import { readdirSync } from "node:fs";
import { join } from "node:path";

/** Link to a résumé only if a PDF with "resume" in its name exists in /public. */
export const resumeHref: string | undefined = (() => {
  try {
    const file = readdirSync(join(process.cwd(), "public")).find((f) => /resume.*\.pdf$/i.test(f));
    return file ? `/${file}` : undefined;
  } catch {
    return undefined;
  }
})();
