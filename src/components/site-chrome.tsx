"use client";

import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { BanglaChrome } from "./bangla-chrome";
import type { SiteSettings } from "@/lib/cms";
import { FloatingActions } from "./floating-actions";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function SiteChrome({ settings, children }: { settings: SiteSettings; children: ReactNode }) {
  const pathname = usePathname();
  const bn = pathname === "/bn" || pathname.startsWith("/bn/");
  useEffect(() => { document.documentElement.lang = bn ? "bn" : "en"; }, [bn]);
  if (pathname.startsWith("/admin")) return <>{children}</>;
  if (bn) return <BanglaChrome settings={settings}>{children}</BanglaChrome>;
  return <><SiteHeader phone={settings.phone} email={settings.email} tagline={settings.tagline} /><div id="main-content">{children}</div><SiteFooter settings={settings} /><FloatingActions whatsappNumber={settings.whatsappNumber || settings.phone} /></>;
}
