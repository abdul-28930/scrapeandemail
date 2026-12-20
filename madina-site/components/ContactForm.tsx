"use client";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { ArrowRight } from "lucide-react";
import { waLink } from "@/lib/site";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("Diet consultation");
  const [msg, setMsg] = useState("");
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = `Assalamu alaikum, I'm ${name}. I'd like to enquire about: ${topic}.${msg ? "\n" + msg : ""}`;
    window.open(waLink(text), "_blank", "noopener");
  }
  return (
    <form className="form" onSubmit={submit}>
      <label>Your name<input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
      <label>I'm interested in
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          {["Diet consultation", "Acupressure therapy", "Hijama (cupping)", "Thibb & Acupressure course", "Diet & Lifestyle Therapy course", "Hijama workshop", "Something else"].map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <label>Tell us briefly (optional)<textarea rows={3} value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
      <button className="btn btn-gold" type="submit"><FaWhatsapp size={18} aria-hidden /> Continue on WhatsApp <ArrowRight size={16} aria-hidden /></button>
    </form>
  );
}
