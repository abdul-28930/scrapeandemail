import Reveal from "./Reveal";
import Bloom from "./Bloom";
import { BadgeCheck, Award } from "lucide-react";
import type { Dict } from "@/lib/i18n";

export default function CredentialsBento({ t }: { t: Dict }) {
  const c = t.credentials;
  return (
    <section className="sec cred-sec">
      <div className="bloom-bg light" aria-hidden><Bloom id="crA" className="bg1" /><Bloom id="crB" className="bg2" /></div>
      <div className="wrap rel">
        <Reveal className="big-head">
          <span className="eyebrow">{c.eyebrow}</span>
          <h2 className="grad-text-h">{c.title}</h2>
        </Reveal>
        <div className="bento cred-bento">
          <Reveal className="b cr-reg">
            <div className="gt reg-tile">
              <i className="squircle xl" aria-hidden><BadgeCheck strokeWidth={1.5} /></i>
              <h3>{c.regTitle}</h3>
              <b className="regno" dir="ltr">{c.regNo}</b>
              <p dir="ltr">{c.regOrg}</p>
            </div>
          </Reveal>
          {c.items.map(([a, b], i) => (
            <Reveal key={a} className={`b cr-d cr-d${i + 1}`} delay={(i + 1) * 80}>
              <div className="gt light cred-tile">
                <i className="squircle light" aria-hidden><Award size={22} strokeWidth={1.6} /></i>
                <h3>{a}</h3>
                <small dir="auto">{b}</small>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
