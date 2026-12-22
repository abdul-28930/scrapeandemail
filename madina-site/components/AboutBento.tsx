import Reveal from "./Reveal";
import Bloom from "./Bloom";
import { ArrowRight, Check, Clock3, Users } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { waLink } from "@/lib/site";
import type { Dict } from "@/lib/i18n";

export default function AboutBento({ t }: { t: Dict }) {
  const a = t.about;
  return (
    <section id="about" className="sec about-sec">
      <div className="bloom-bg light" aria-hidden><Bloom id="abA" className="bg1" /><Bloom id="abB" className="bg2" /></div>
      <div className="wrap rel">
        <Reveal className="big-head">
          <span className="eyebrow">{a.eyebrow}</span>
          <h2>{a.title1} <span className="grad-text">{a.title2}</span></h2>
        </Reveal>

        <div className="bento bento-a">
          <Reveal className="b a-story">
            <div className="gt light">
              <h3>{a.storyTitle}</h3>
              <p>{a.p1}</p>
              <p>{a.p2a}<b>{a.p2b}</b>{a.p2c}</p>
            </div>
          </Reveal>

          <Reveal className="b a-founder" delay={100}>
            <div className="gt light founder-tile">
              <div className="portrait" role="img" aria-label={a.founder.photoAlt}><span>SA</span></div>
              <span className="eyebrow">{a.founder.label}</span>
              <h3>{a.founder.name}</h3>
              <small className="creds" dir="ltr">M.Sc, M.Acu, DND, DCP</small>
              <p>{a.founder.text}</p>
              <a className="pill dark-pill" href={waLink(t.wa.bookWith)} target="_blank" rel="noopener noreferrer"><FaWhatsapp size={17} aria-hidden /> {a.founder.btn}</a>
            </div>
          </Reveal>

          <Reveal className="b a-checks" delay={160}>
            <div className="gt light">
              <b className="lt-title">{a.practises}</b>
              <ul className="chk-list">{a.points.map((p) => <li key={p}><Check size={16} aria-hidden /> {p}</li>)}</ul>
            </div>
          </Reveal>

          <Reveal className="b a-pills" delay={220}>
            <div className="pill-stack">
              <div className="gt pill-tile light-pill"><span className="pi"><Clock3 size={22} aria-hidden /></span><div><small>{a.pills.exp}</small><b>{a.pills.expVal}</b></div></div>
              <div className="gt pill-tile light-pill"><span className="pi"><Users size={22} aria-hidden /></span><div><small>{a.pills.trained}</small><b>{a.pills.trainedVal}</b></div></div>
            </div>
          </Reveal>

          <Reveal className="b a-quote" delay={280}>
            <div className="gt gold-tile">
              <p>{a.quote}</p>
              <a className="pill dark-pill" href="#contact">{a.visit} <ArrowRight size={14} aria-hidden className="flip" /></a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
