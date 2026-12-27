// Public address used for canonical links, sitemap and social previews.
// Per-team Vercel aliases and the old placeholder domain are replaced by the public address;
// any other configured value (for example a real domain later) is used as it is.
export const PUBLIC_URL = "https://globepatheducation-beta.vercel.app";

export function resolveSiteUrl(value?: string | null) {
  const url = (value || "").trim().replace(/\/$/, "");
  return !url || /globepath\.education$|-amandhv403[^/]*\.vercel\.app$/.test(url) ? PUBLIC_URL : url;
}

// English paths that also have a Bangla page under /bn.
export const bnPaths = ["", "study-abroad", "universities", "courses", "scholarships", "services", "student-visa", "about", "contact", "profile-assessment"];

export function languageAlternates(key: string) {
  const en = `/${key}`;
  return { canonical: en, languages: { en, bn: key ? `/bn/${key}` : "/bn", "x-default": en } };
}
