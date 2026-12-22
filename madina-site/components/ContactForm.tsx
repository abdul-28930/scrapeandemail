"use client";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { ArrowRight } from "lucide-react";
import { waLink } from "@/lib/site";
import { fill } from "@/lib/i18n";

type Form = { name: string; interest: string; brief: string; btn: string; options: string[] };

export default function ContactForm({ form, message }: { form: Form; message: string }) {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(form.options[0]);
  const [msg, setMsg] = useState("");
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = fill(message, { name, topic }) + (msg ? "\n" + msg : "");
    window.open(waLink(text), "_blank", "noopener");
  }
  return (
    <form className="form" onSubmit={submit}>
      <label>{form.name}<input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
      <label>{form.interest}
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          {form.options.map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <label>{form.brief}<textarea rows={3} value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
      <button className="btn btn-gold" type="submit"><FaWhatsapp size={18} aria-hidden /> {form.btn} <ArrowRight size={16} aria-hidden className="flip" /></button>
    </form>
  );
}
