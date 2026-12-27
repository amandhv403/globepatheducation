// Static Banglish guides stored in public/blog/<slug>/index.html.
import guides from "./guides.json";

export { guides };
export const guideSlugs = guides.map((guide) => guide.slug);
