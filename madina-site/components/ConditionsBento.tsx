import Reveal from "./Reveal";
import Bloom from "./Bloom";
import { Activity, Droplet, HeartPulse, Hand, Sun, Bone, Flame, Flower2, Zap, ShieldCheck, Brain, Smile, ArrowRight, type LucideIcon } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { waLink } from "@/lib/site";
import { fill, type Dict } from "@/lib/i18n";

const icons: LucideIcon[] = [Activity, Droplet, HeartPulse, Hand, Sun, Bone, Flame, Flower2, Zap, ShieldCheck, Brain, Smile];

export default function ConditionsBento({ t }: { t: Dict }) {
  const c = t.conditions;
  const [feat, ...rest] = c.items;
  const FeatIcon = icons[0];
  return (
    <section id="conditions" className="sec cond-sec">
      <div className="bloom-bg light" aria-hidden><Bloom id="cdA" className="bg1" /><Bloom id="cdB" className="bg2" /></div>
      <div className="wrap rel">
        <Reveal className="big-head">
          <span className="eyebrow">{c.eyebrow}</span>
          <h2>{c.title1} <span className="grad-text">{c.title2}</span></h2>
          <p className="bh-sub">{c.sub}</p>
        </Reveal>

        <div className="bento cond-bento">
          <Reveal className="b cb-feature">
            <a className="gt light feature-tile" href={waLink(fill(t.wa.learn, { x: feat[0] }))} target="_blank" rel="noopener noreferrer">
              <i className="squircle xl" aria-hidden><FeatIcon strokeWidth={1.6} /></i>
              <h3>{feat[0]}</h3>
              <small>{feat[1]}</small>
              <p>{c.featureText}</p>
              <span className="more"><FaWhatsapp size={16} aria-hidden /> <ArrowRight size={16} aria-hidden className="flip" /></span>
            </a>
          </Reveal>
          {rest.map(([title, sub], i) => {
            const Ic = icons[i + 1];
            return (
              <Reveal key={title} className="b cb-tile" delay={Math.min(i * 40, 160)}>
                <a className="gt light cond-tile" href={waLink(fill(t.wa.learn, { x: title }))} target="_blank" rel="noopener noreferrer">
                  <i className="squircle light" aria-hidden><Ic size={20} strokeWidth={1.7} /></i>
                  <h3>{title}</h3>
                  <small>{sub}</small>
                </a>
              </Reveal>
            );
          })}
          <Reveal className="b cb-cta" delay={160}>
            <a className="gt gold-tile cta-tile" href={waLink(t.wa.ask)} target="_blank" rel="noopener noreferrer">
              <b>{c.ctaTitle}</b>
              <span className="pill dark-pill"><FaWhatsapp size={16} aria-hidden /> {c.ctaBtn}</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
