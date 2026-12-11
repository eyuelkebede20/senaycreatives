// Portfolio links are stored in the existing `applications.portfolio_url` column as a
// newline-separated list — one URL per line. That keeps older single-link rows readable
// while letting applicants submit several links (portfolio, LinkedIn, Behance, showreel…)
// without a schema migration.

/** Split a stored `portfolio_url` value into individual, trimmed links. */
export function parsePortfolioLinks(value: string | null | undefined): string[] {
  if (!value) return [];
  return value
    .split(/\r?\n/)
    .map((link) => link.trim())
    .filter(Boolean);
}

/** Collapse submitted links into the stored representation (null when there are none). */
export function serializePortfolioLinks(links: readonly string[]): string | null {
  const clean = Array.from(new Set(links.map((l) => l.trim()).filter(Boolean)));
  return clean.length ? clean.join("\n") : null;
}
