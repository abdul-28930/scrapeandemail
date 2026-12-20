import Reveal from "./Reveal";
import Bloom from "./Bloom";
import { ArrowRight, Check, Clock3, Users } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { founderPoints, waLink } from "@/lib/site";

export default function AboutBento() {
  return (
    <section id="about" className="sec about-sec">
      <div className="bloom-bg light" aria-hidden><Bloom id="abA" className="bg1" /><Bloom id="abB" className="bg2" /></div>
      <div className="wrap rel">
        <Reveal className="big-head">
          <span className="eyebrow">About us</span>
          <h2>Wellness begins <span className="grad-text">at home</span></h2>
        </Reveal>

        <div className="bento bento-a">
          <Reveal className="b a-story">
            <div className="gt light">
              <h3>Holistic, personalised care rooted in natural healing</h3>
              <p>At Madina Health &amp; Wellness Centre we combine modern dietetics, lifestyle therapy, Thibb, acupressure and cupping to address the root cause of illness — not just symptoms.</p>
              <p>We teach time-tested practices of Thibb, Acupressure and Aromatherapy so everyday people can step into the role of a <b>“home therapist”</b> — caring for themselves and their loved ones, and addressing minor ailments before they escalate.</p>
            </div>
          </Reveal>

          <Reveal className="b a-founder" delay={100}>
            <div className="gt light founder-tile">
              <div className="portrait" role="img" aria-label="Photo of Syed Abdul Ahad (to be added)"><span>SA</span></div>
              <span className="eyebrow">Founder</span>
              <h3>Syed Abdul Ahad</h3>
              <small className="creds">M.Sc, M.Acu, DND, DCP</small>
              <p>With over 12 years of hands-on clinical experience, he combines evidence-based modern dietetics with traditional Islamic healing practices — treating patients across India &amp; abroad and training hundreds of practitioners.</p>
              <a className="pill dark-pill" href={waLink("Assalamu alaikum, I would like to book a consultation with Syed Abdul Ahad.")} target="_blank" rel="noopener noreferrer"><FaWhatsapp size={17} aria-hidden /> Book with him</a>
            </div>
          </Reveal>

          <Reveal className="b a-checks" delay={160}>
            <div className="gt light">
              <b className="lt-title">What he practises</b>
              <ul className="chk-list">{founderPoints.map((p) => <li key={p}><Check size={16} aria-hidden /> {p}</li>)}</ul>
            </div>
          </Reveal>

          <Reveal className="b a-pills" delay={220}>
            <div className="pill-stack">
              <div className="gt pill-tile light-pill"><span className="pi"><Clock3 size={22} aria-hidden /></span><div><small>Clinical experience</small><b>12+ years</b></div></div>
              <div className="gt pill-tile light-pill"><span className="pi"><Users size={22} aria-hidden /></span><div><small>Trained</small><b>Hundreds</b></div></div>
            </div>
          </Reveal>

          <Reveal className="b a-quote" delay={280}>
            <div className="gt gold-tile">
              <p>“Compassionate, holistic care — always just a touch or a breath away.”</p>
              <a className="pill dark-pill" href="#contact">Visit the clinic <ArrowRight size={14} aria-hidden /></a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
