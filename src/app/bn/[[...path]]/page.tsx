import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BanglaEnquiry } from "@/components/bangla-enquiry";
import { bnPages } from "@/lib/bn";
import { languageAlternates } from "@/lib/site-url";

type Props = { params: Promise<{ path?: string[] }> };

export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(bnPages).map((key) => ({ path: key ? [key] : [] })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const key = (await params).path?.join("/") || "";
  const page = bnPages[key];
  if (!page) return {};
  const url = key ? `/bn/${key}` : "/bn";
  return { title: page.title, description: page.description, alternates: { ...languageAlternates(key), canonical: url }, openGraph: { title: page.title, description: page.description, url, locale: "bn_BD", images: ["/og.png"] } };
}

export default async function BanglaPage({ params }: Props) {
  const key = (await params).path?.join("/") || "";
  const page = bnPages[key];
  if (!page) notFound();
  return (
    <main>
      <section className="bn-hero"><div className="container">
        <h1>{page.h1}</h1>
        <p>{page.intro}</p>
        <div className="bn-actions">
          <Link className="button button-light" href="/bn/profile-assessment">প্রোফাইল যাচাই করুন</Link>
          <Link className="button button-light" href="/bn/contact">পরামর্শ নিন</Link>
        </div>
      </div></section>
      {page.blocks.map((block) => (
        <section className="internal-section" key={block.h}><div className="container">
          <h2>{block.h}</h2>
          {block.p && <p>{block.p}</p>}
          {block.list && <ul className="guide-list">{block.list.map(([text, extra]) => <li key={text}>{extra?.startsWith("/") ? <Link href={extra} hrefLang="en">{text}</Link> : <span className="guide-item"><strong>{text}</strong>{extra ? `: ${extra}` : ""}</span>}</li>)}</ul>}
        </div></section>
      ))}
      {page.english && <section className="internal-section muted"><div className="container"><Link className="button button-primary" href={page.english[1]} hrefLang="en">{page.english[0]}</Link></div></section>}
      {page.form && <section className="internal-section muted"><div className="container"><div className="consultation-card"><BanglaEnquiry detailed={page.form === "detailed"} /></div></div></section>}
    </main>
  );
}
