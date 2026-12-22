import Header from "@/components/Header";
import Stats from "@/components/Stats";
import Reveal from "@/components/Reveal";
import Botanical from "@/components/Botanical";
import Bento from "@/components/Bento";
import CoursesBento from "@/components/CoursesBento";
import AboutBento from "@/components/AboutBento";
import ConditionsBento from "@/components/ConditionsBento";
import CredentialsBento from "@/components/CredentialsBento";
import TestimonialsBento from "@/components/TestimonialsBento";
import CallButton from "@/components/CallButton";
import Icon, { type IconName } from "@/components/Icon";
import Fx from "@/components/Fx";
import ContactForm from "@/components/ContactForm";
import { FaWhatsapp, FaInstagram, FaYoutube } from "react-icons/fa6";
import { Download, MapPin, Clock, Phone, ArrowRight } from "lucide-react";
import { site, waLink, serviceIcons } from "@/lib/site";
import { getDict, fill, type Lang } from "@/lib/i18n";

function Head({ eyebrow, title, light }: { eyebrow: string; title: string; light?: boolean }) {
  return (
    <Reveal className={light ? "head light" : "head"}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <div className="rule" aria-hidden><i /></div>
    </Reveal>
  );
}

export default function Home({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const book = waLink(t.wa.book);
  return (
    <>
      <Fx />
      <Header lang={lang} labels={t.nav} waBook={book} />
      <main id="top">
        <section className="hero">
          <Botanical seed={11} />
          <div className="hero-veil" aria-hidden />
          <div className="wrap hero-c">
            <span className="bismillah glow-soft" lang="ar" dir="rtl">بسم الله الرحمن الرحيم</span>
            <h1><span className="line l1">{t.hero.l1}</span> <span className="nb line l2"><span className="glow-gold">{t.hero.good}</span> <i className="squircle inline" aria-hidden><Icon name="leaf" /></i> <span className="glow-gold">{t.hero.hands}</span></span></h1>
            <p>{t.hero.sub}</p>
            <div className="cta-row">
              <a className="pill big" href={book} target="_blank" rel="noopener noreferrer">{t.hero.cta1}</a>
              <a className="pill big soft" href="#courses">{t.hero.cta2}</a>
            </div>
          </div>
          <a className="tilt-card glass" href={book} target="_blank" rel="noopener noreferrer">
            <span>{t.hero.chat}</span>
            <i className="squircle sm" aria-hidden><Icon name="chat" /></i>
            <b className="pill tiny">{t.hero.chatBtn} <ArrowRight size={12} aria-hidden className="flip" /></b>
          </a>
          <i className="squircle fl a" aria-hidden><Icon name="salad" /></i><i className="squircle fl b" aria-hidden><Icon name="hands" /></i><i className="squircle fl c" aria-hidden><Icon name="cupping" /></i>
        </section>

        <Stats labels={t.stats} ariaLabel={t.hero.l1} />

        <div className="marquee" aria-hidden>
          <div className="mq-track">
            {[0, 1].map((k) => <span key={k}>{t.marquee}</span>)}
          </div>
        </div>

        <ConditionsBento t={t} />

        <section id="services" className="sec soft-blue">
          <div className="wrap">
            <Reveal className="big-head">
              <span className="eyebrow">{t.services.eyebrow}</span>
              <h2>{t.services.title}</h2>
            </Reveal>
            <div className="duo">
              <Reveal>
                <div className="mesh-panel dark-mesh">
                  <Botanical seed={4} density={0.8} />
                  <div className="mp-in">
                    <small>{t.services.a.small}</small>
                    <h3>{t.services.a.title}</h3>
                    <p>{t.services.a.text}</p>
                    <ul className="ticks light">{t.services.items.slice(0, 2).map((x) => <li key={x.title}>{x.title}</li>)}</ul>
                    <a className="pill soft" href={book} target="_blank" rel="noopener noreferrer"><Download size={16} aria-hidden /> {t.services.a.btn}</a>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div className="mesh-panel blur-mesh">
                  <div className="mp-in center">
                    <h3>{t.services.b.title}</h3>
                    <div className="tiles">
                      {t.services.items.map((x, i) => (
                        <a key={x.title} className="tile" href={waLink(fill(t.wa.learn, { x: x.title }))} target="_blank" rel="noopener noreferrer">
                          <i className="squircle" aria-hidden><Icon name={serviceIcons[i] as IconName} /></i><b>{x.title}</b><em>{t.services.b.tap}</em>
                        </a>
                      ))}
                    </div>
                    <p className="mp-note">{t.services.b.note}</p>
                    <a className="pill soft" href={book} target="_blank" rel="noopener noreferrer">{t.services.b.btn}</a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <Bento t={t} />
        <CoursesBento t={t} />
        <AboutBento t={t} />
        <CredentialsBento t={t} />
        <TestimonialsBento t={t} />

        <section id="faq" className="sec sage">
          <div className="wrap narrow">
            <Head eyebrow={t.faq.eyebrow} title={t.faq.title} />
            {t.faq.items.map(([q, a]) => (
              <details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </section>

        <section id="contact" className="sec dark pattern">
          <div className="wrap contact">
            <Reveal>
              <span className="eyebrow">{t.contact.eyebrow}</span>
              <h2>{t.contact.title}</h2>
              <div className="rule left" aria-hidden><i /></div>
              <address>
                <b><MapPin size={14} aria-hidden /> {t.contact.address}</b>
                {site.address.map((l) => <span key={l} dir="ltr" className="addr">{l}</span>)}
                <b><Clock size={14} aria-hidden /> {t.contact.hours}</b><span>{t.contact.hoursVal}</span>
                <b><Phone size={14} aria-hidden /> {t.contact.phone}</b>
                <span><a className="tel" href={`tel:${site.phone}`} dir="ltr">{site.phoneDisplay}</a></span>
              </address>
              <iframe title={t.contact.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`} />
            </Reveal>
            <Reveal delay={120}><div className="formcard"><h3>{t.contact.form.title}</h3><ContactForm form={t.contact.form} message={t.wa.form} /></div></Reveal>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <b>{site.name}</b>
          <div className="socials">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram size={20} /></a>
            <a href={site.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><FaYoutube size={20} /></a>
            <a href={waLink(t.wa.hello)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp size={20} /></a>
          </div>
          <p>{t.footer.recognised}</p>
          <p className="disc">{t.footer.disclaimer}</p>
          <p>© {new Date().getFullYear()} {site.name}. {t.footer.rights}</p>
        </div>
      </footer>

      <CallButton label={t.nav.call} />
      <a className="fab" href={book} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
        <FaWhatsapp size={30} aria-hidden />
      </a>
    </>
  );
}
