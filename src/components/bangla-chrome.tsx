"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import type { SiteSettings } from "@/lib/cms";
import { Brand } from "./ui";

const nav = [["হোম", "/bn"], ["দেশ", "/bn/study-abroad"], ["বিশ্ববিদ্যালয়", "/bn/universities"], ["কোর্স", "/bn/courses"], ["স্কলারশিপ", "/bn/scholarships"], ["সেবা", "/bn/services"], ["স্টুডেন্ট ভিসা", "/bn/student-visa"], ["আমাদের কথা", "/bn/about"], ["যোগাযোগ", "/bn/contact"]];

export function BanglaChrome({ settings, children }: { settings: SiteSettings; children: ReactNode }) {
  const pathname = usePathname();
  const digits = (settings.whatsappNumber || settings.phone).replace(/\D/g, "");
  const english = pathname.replace(/^\/bn/, "") || "/";
  return (
    <div className="bn-site" lang="bn">
      <header className="container bn-header">
        <Brand />
        <nav className="bn-nav" aria-label="প্রধান মেনু">{nav.map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}</nav>
        <Link className="button button-secondary" href={english} hrefLang="en" lang="en">English</Link>
      </header>
      <div id="main-content">{children}</div>
      <footer className="bn-footer"><div className="container">
        <p>{settings.companyName}: বিদেশে পড়াশোনার পরামর্শ ও আবেদন সহায়তা। ভর্তি, স্কলারশিপ ও ভিসার সিদ্ধান্ত নেয় সংশ্লিষ্ট প্রতিষ্ঠান ও সরকার।</p>
        <p><a href={`tel:${settings.phone.replace(/\s/g, "")}`}>{settings.phone}</a><a href={`mailto:${settings.email}`}>{settings.email}</a></p>
        <p><Link href="/bn/profile-assessment">প্রোফাইল যাচাই</Link><Link href="/blog">গাইড ও ব্লগ</Link></p>
      </div></footer>
      <a className="whatsapp-float" href={`https://wa.me/${digits}?text=${encodeURIComponent("আসসালামু আলাইকুম, বিদেশে পড়াশোনা নিয়ে পরামর্শ চাই।")}`} target="_blank" rel="noreferrer" aria-label="হোয়াটসঅ্যাপে লিখুন"><MessageCircle size={22} /><span>WhatsApp</span></a>
    </div>
  );
}
