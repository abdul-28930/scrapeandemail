"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Sparkles, Phone } from "lucide-react";
import { site, waLink } from "@/lib/site";
import { langs, langLabel, langPath, type Lang } from "@/lib/i18n";

type Props = { lang: Lang; labels: { conditions: string; services: string; courses: string; about: string; faq: string; contact: string; book: string; menu: string; language: string; call: string }; waBook: string };

export default function Header({ lang, labels, waBook }: Props) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    let cur = false;
    const f = () => { const v = window.scrollY > 420; if (v !== cur) { cur = v; setSolid(v); } };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const links: [string, string][] = [[labels.conditions, "#conditions"], [labels.services, "#services"], [labels.courses, "#courses"], [labels.about, "#about"], [labels.faq, "#faq"], [labels.contact, "#contact"]];
  return (
    <header className={solid ? "hdr solid" : "hdr"}>
      <div className="wrap hdr-in">
        <a href="#top" className="brand" aria-label={site.name}>
          <span className="brand-mark" aria-hidden><Sparkles size={24} strokeWidth={1.8} /></span>
          <span><b>Madina</b><small>Health &amp; Wellness Centre</small></span>
        </a>
        <nav className={open ? "nav open" : "nav"} aria-label="Primary">
          {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
          <div className="lang-switch" role="group" aria-label={labels.language}>
            {langs.map((l) => (
              <Link key={l} href={langPath[l]} hrefLang={l} lang={l} className={l === lang ? "on" : ""} aria-current={l === lang ? "true" : undefined} onClick={() => setOpen(false)}>{langLabel[l]}</Link>
            ))}
          </div>
          <a className="call-link" href={`tel:${site.phone}`}><Phone size={16} aria-hidden /> {labels.call}</a>
          <a className="btn btn-gold nav-cta" href={waBook} target="_blank" rel="noopener noreferrer">{labels.book}</a>
        </nav>
        <button className="burger" aria-label={labels.menu} aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /><i /></button>
      </div>
    </header>
  );
}
