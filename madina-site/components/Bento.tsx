import Reveal from "./Reveal";
import Icon, { type IconName } from "./Icon";
import Bloom from "./Bloom";
import { ArrowRight, Check, Star, Users } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { serviceIcons, waLink } from "@/lib/site";
import { fill, type Dict } from "@/lib/i18n";

export default function Bento({ t }: { t: Dict }) {
  const j = t.journey;
  const book = waLink(t.wa.book);
  return (
    <section id="journey" className="sec bento-sec">
      <div className="bloom-bg" aria-hidden><Bloom id="bgA" className="bg1" /><Bloom id="bgB" className="bg2" /></div>
      <div className="wrap rel">
        <Reveal className="big-head light">
          <span className="eyebrow">{j.eyebrow}</span>
          <h2>{j.title1} <span className="glow-gold">{j.title2}</span></h2>
          <p>{j.sub}</p>
        </Reveal>

        <div className="bento">
          <Reveal className="b b-flower">
            <div className="gt flower-tile">
              <div className="ft-brand"><Icon name="sparkles" size={22} /><b>Madina</b></div>
              <Bloom id="tileF" className="tile-bloom" />
              <div className="ft-bottom glass-chip">
                <small>{j.flower.belief}</small>
                <b>{j.flower.title}</b>
                <a className="pill tiny" href="#about">{j.flower.btn} <ArrowRight size={12} aria-hidden className="flip" /></a>
              </div>
            </div>
          </Reveal>

          <Reveal className="b b-media" delay={80}>
            <div className="gt media-tile">
              <i className="squircle big-sq" aria-hidden><Icon name="leaf" /></i>
              <div className="mt-text">
                <h3>{j.media.title}</h3>
                <p>{j.media.text}</p>
                <small>{j.media.small}</small>
              </div>
              <div className="mt-actions">
                <a className="pill" href={book} target="_blank" rel="noopener noreferrer"><FaWhatsapp size={17} aria-hidden /> {j.media.book}</a>
                <a className="pill soft" href="#courses">{j.media.courses}</a>
              </div>
            </div>
          </Reveal>

          <Reveal className="b b-chart" delay={120}>
            <div className="gt chart-tile">
              <div className="ct-top"><b>{j.chart.title}</b><span className="tag">{j.chart.tag}</span></div>
              <svg viewBox="0 0 320 150" className="chart" aria-hidden focusable="false">
                <defs>
                  <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe7a8" stopOpacity=".55" /><stop offset="1" stopColor="#ffe7a8" stopOpacity="0" /></linearGradient>
                </defs>
                {[30, 70, 110].map((y) => <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="#fff" strokeOpacity=".18" strokeDasharray="3 5" />)}
                <path d="M0 128 C40 122 60 96 100 100 S160 62 200 66 S270 28 320 24 L320 150 L0 150Z" fill="url(#cg)" />
                <path className="draw" d="M0 128 C40 122 60 96 100 100 S160 62 200 66 S270 28 320 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
                <circle cx="200" cy="66" r="7" fill="#fff" />
                <circle cx="200" cy="66" r="3" fill="#C9A24B" />
              </svg>
              <p>{j.chart.text}</p>
            </div>
          </Reveal>

          <Reveal className="b b-book" delay={160}>
            <div className="gt white-tile">
              <b className="wt-title">{j.book.title}</b>
              <ul>
                {t.services.items.map((x, i) => (
                  <li key={x.title}>
                    <a href={waLink(fill(t.wa.service, { x: x.title }))} target="_blank" rel="noopener noreferrer">
                      <i className="squircle sm light" aria-hidden><Icon name={serviceIcons[i] as IconName} /></i>
                      <span>{x.title}</span>
                      <ArrowRight size={16} aria-hidden className="flip" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="b b-steps" delay={200}>
            <div className="gt steps-tile">
              <b className="st-title">{j.steps.title}</b>
              <ol>
                {j.steps.items.map(([ti, d], i) => (
                  <li key={ti}><span className="num sm">{i + 1}</span><div><h4>{ti}</h4><p>{d}</p></div></li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal className="b b-pills" delay={240}>
            <div className="pill-stack">
              <div className="gt pill-tile"><span className="pi"><Users size={22} aria-hidden /></span><div><small>{j.pills.clients}</small><b dir="ltr">5000+</b></div><span className="bars" aria-hidden><i /><i /><i /><i /><i /></span></div>
              <div className="gt pill-tile"><span className="pi"><Star size={22} aria-hidden /></span><div><small>{j.pills.rating}</small><b dir="ltr">4.8 / 5</b></div><span className="chk"><Check size={16} aria-hidden /></span></div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
