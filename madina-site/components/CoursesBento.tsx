import Reveal from "./Reveal";
import Icon, { type IconName } from "./Icon";
import Bloom from "./Bloom";
import { ArrowRight, Check, GraduationCap, Users } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { courses, waLink } from "@/lib/site";

const icons: IconName[] = ["leaf", "salad", "cupping"];

export default function CoursesBento() {
  return (
    <section id="courses" className="sec bento-sec courses-sec">
      <div className="bloom-bg" aria-hidden><Bloom id="cbA" className="bg1" /><Bloom id="cbB" className="bg2" /></div>
      <div className="wrap rel">
        <Reveal className="big-head light">
          <span className="eyebrow">Education &amp; training</span>
          <h2>Learn to care for your family, <span className="glow-gold">at home</span></h2>
          <p>Gain skills in Thibb, cupping therapy and clinical nutrition from an experienced practitioner.</p>
        </Reveal>

        <div className="bento bento-c">
          {courses.map((c, i) => (
            <Reveal key={c.title} className={`b c-course c${i + 1}`} delay={i * 90}>
              <article className="gt course-tile">
                <div className="cr-head">
                  <i className="squircle" aria-hidden><Icon name={icons[i]} /></i>
                  <span className="badge">Home Therapist Programme</span>
                </div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <ul className="tags">{c.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                <a className="pill" target="_blank" rel="noopener noreferrer" href={waLink(`Assalamu alaikum, I'd like to enquire about the "${c.title}".`)}>
                  <FaWhatsapp size={17} aria-hidden /> Enquire now <ArrowRight size={14} aria-hidden />
                </a>
              </article>
            </Reveal>
          ))}

          <Reveal className="b c-info" delay={280}>
            <div className="gt white-tile">
              <b className="wt-title">Who can join?</b>
              <ul className="chk-list">
                <li><Check size={16} aria-hidden /> Anyone who wants to care for their family at home</li>
                <li><Check size={16} aria-hidden /> Learn practical, hands-on protocols</li>
                <li><Check size={16} aria-hidden /> Taught by a practitioner with 12+ years of experience</li>
              </ul>
              <a className="pill dark-pill" href={waLink("Assalamu alaikum, please share details of all your courses (duration, fees, schedule).")} target="_blank" rel="noopener noreferrer">Ask for dates &amp; fees <ArrowRight size={14} aria-hidden /></a>
            </div>
          </Reveal>

          <Reveal className="b c-pills" delay={340}>
            <div className="pill-stack">
              <div className="gt pill-tile"><span className="pi"><Users size={22} aria-hidden /></span><div><small>Practitioners trained</small><b>Hundreds</b></div></div>
              <div className="gt pill-tile"><span className="pi"><GraduationCap size={22} aria-hidden /></span><div><small>Programmes offered</small><b>3 courses</b></div></div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
