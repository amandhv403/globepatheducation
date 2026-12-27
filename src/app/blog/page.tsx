import { guides } from "@/lib/guides";
import type { Metadata } from "next";
import { getPageHero, pageMetadata } from "@/lib/cms";
import { ResourcesSection } from "@/components/home-sections";
import { PageHero } from "@/components/ui";
import { getArticles } from "@/lib/cms";

export async function generateMetadata(): Promise<Metadata> { return pageMetadata("blog"); }

export default async function BlogPage() {
  const articles = await getArticles("Education hub page");
  return <main><PageHero {...(await getPageHero("blog"))} /><ResourcesSection articles={articles} all /><section className="internal-section muted"><div className="container"><h2>Quick guides in Banglish</h2><p>বাংলা-ইংরেজি মিশিয়ে লেখা ছোট গাইড।</p><ul className="guide-list" lang="bn-Latn">{guides.map((guide) => <li key={guide.slug}><a href={`/blog/${guide.slug}`}>{guide.title}</a></li>)}</ul></div></section></main>;
}
