"use client";
import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { site, waLink } from "@/lib/site";

const links = [["Conditions", "#conditions"], ["Services", "#services"], ["Courses", "#courses"], ["About", "#about"], ["FAQ", "#faq"], ["Contact", "#contact"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => { let cur = false; const f = () => { const v = window.scrollY > 420; if (v !== cur) { cur = v; setSolid(v); } }; f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <header className={solid ? "hdr solid" : "hdr"}>
      <div className="wrap hdr-in">
        <a href="#top" className="brand" aria-label={site.name}>
          <span className="brand-mark" aria-hidden><Sparkles size={24} strokeWidth={1.8} /></span>
          <span><b>Madina</b><small>Health &amp; Wellness Centre</small></span>
        </a>
        <nav className={open ? "nav open" : "nav"} aria-label="Primary">
          {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
          <a className="btn btn-gold nav-cta" href={waLink("Assalamu alaikum, I would like to book a consultation.")} target="_blank" rel="noopener noreferrer">Book Consultation</a>
        </nav>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /><i /></button>
      </div>
    </header>
  );
}
