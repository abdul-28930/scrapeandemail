"use client";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import Icon, { type IconName } from "@/components/Icon";
import { courses, waLink } from "@/lib/site";

const icons: IconName[] = ["leaf", "salad", "cupping"];

export default function CourseTabs() {
  const [i, setI] = useState(0);
  const c = courses[i];
  return (
    <div className="glass-panel">
      <div className="tabs" role="tablist" aria-label="Courses">
        {courses.map((x, k) => (
          <button key={x.title} role="tab" aria-selected={k === i} className={k === i ? "tab on" : "tab"} onClick={() => setI(k)}>
            {x.title.replace(" Course", "").replace(" (Cupping Therapy)", "")}
          </button>
        ))}
      </div>
      <div className="panel-body" key={i}>
        <div className="squircle big" aria-hidden><Icon name={icons[i]} /></div>
        <div className="pb-text">
          <span className="badge">Home Therapist Programme</span>
          <h3>{c.title}</h3>
          <p>{c.text}</p>
          <ul className="tags">{c.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div className="pb-actions">
          <a className="pill" target="_blank" rel="noopener noreferrer" href={waLink(`Assalamu alaikum, I'd like to enquire about the "${c.title}".`)}><FaWhatsapp size={18} aria-hidden /> Enquire Now</a>
          <a className="pill soft" target="_blank" rel="noopener noreferrer" href={waLink("Assalamu alaikum, please share details of all your courses (duration, fees, schedule).")}>All course details</a>
        </div>
      </div>
    </div>
  );
}
