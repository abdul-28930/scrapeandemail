import Header from "@/components/Header";
import Stats from "@/components/Stats";
import Reveal from "@/components/Reveal";
import Botanical from "@/components/Botanical";
import Icon from "@/components/Icon";
import { FaWhatsapp, FaInstagram, FaYoutube } from "react-icons/fa6";
import { Download, MapPin, Clock, Phone, Sparkles, ArrowRight } from "lucide-react";
import Fx from "@/components/Fx";
import CourseTabs from "@/components/CourseTabs";
import ContactForm from "@/components/ContactForm";
import { site, waLink, conditions, services, steps, courses, founderPoints, credentials, testimonials, faqs } from "@/lib/site";

function Head({ eyebrow, title, sub, light }: { eyebrow: string; title: string; sub?: string; light?: boolean }) {
  return (
    <Reveal className={light ? "head light" : "head"}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <div className="rule" aria-hidden><i /></div>
      {sub && <p>{sub}</p>}
    </Reveal>
  );
}

export default function Page() {
  const book = waLink("Assalamu alaikum, I would like to book a consultation.");
  return (
    <>
      <Fx />
      <Header />
      <main id="top">
        <section className="hero">
          <Botanical seed={11} />
          <div className="hero-veil" aria-hidden />
          <div className="wrap hero-c">
            <span className="bismillah glow-soft" lang="ar" dir="rtl">بسم الله الرحمن الرحيم</span>
            <h1><span className="line l1">Your health is in</span> <span className="nb line l2"><span className="glow-gold">good</span> <i className="squircle inline" aria-hidden><Icon name="leaf" /></i> <span className="glow-gold">hands</span></span></h1>
            <p>One-on-one personalised diet plans, lifestyle therapy, acupressure &amp; cupping (Hijama) — to improve your health and heal modern-day diseases, naturally.</p>
            <div className="cta-row">
              <a className="pill big" href={book} target="_blank" rel="noopener noreferrer">Become a client</a>
              <a className="pill big soft" href="#courses">Explore courses</a>
            </div>
          </div>
          <a className="tilt-card glass" href={book} target="_blank" rel="noopener noreferrer">
            <span>Chat with us on WhatsApp and get a free first-call guidance.</span>
            <i className="squircle sm" aria-hidden><Icon name="chat" /></i>
            <b className="pill tiny">Message us <ArrowRight size={12} aria-hidden /></b>
          </a>
          <i className="squircle fl a" aria-hidden><Icon name="salad" /></i><i className="squircle fl b" aria-hidden><Icon name="hands" /></i><i className="squircle fl c" aria-hidden><Icon name="cupping" /></i>
        </section>

        <Stats />

        <div className="marquee" aria-hidden>
          <div className="mq-track">
            {[0, 1].map((k) => (
              <span key={k}>✦ Personalised Diet Plans ✦ Hijama (Cupping) ✦ Acupressure ✦ Lifestyle Therapy ✦ Thibb Courses ✦ Online &amp; In-Clinic ✦ PCOS · Thyroid · Fatty Liver ✦ </span>
            ))}
          </div>
        </div>

        <section id="conditions" className="sec">
          <div className="wrap">
            <Head eyebrow="What we help with" title="Conditions we care for" sub="From metabolic disorders to chronic pain — our holistic therapies are designed to heal naturally and sustainably." />
            <div className="grid cond-grid">
              {conditions.map(([t, s], i) => (
                <Reveal key={t} delay={(i % 4) * 70}><div className="card cond"><span className="dot" aria-hidden><Sparkles size={16} /></span><h3>{t}</h3><p>{s}</p></div></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="sec soft-blue">
          <div className="wrap">
            <Reveal className="big-head">
              <span className="eyebrow">Our services</span>
              <h2>Traditional healing and an individual approach to each client</h2>
            </Reveal>
            <div className="duo">
              <Reveal>
                <div className="mesh-panel dark-mesh">
                  <Botanical seed={4} density={0.8} />
                  <div className="mp-in">
                    <small>What we offer</small>
                    <h3>Personalised diet &amp; lifestyle therapy</h3>
                    <p>One-on-one clinical nutrition and habit coaching designed around your body, history and routine — treating the root cause, not just symptoms.</p>
                    <ul className="ticks light">{services.slice(0, 2).map((x) => <li key={x.title}>{x.title}</li>)}</ul>
                    <a className="pill soft" href={book} target="_blank" rel="noopener noreferrer"><Download size={16} aria-hidden /> Book a diet consult</a>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div className="mesh-panel blur-mesh">
                  <div className="mp-in center">
                    <h3>Choose your therapy</h3>
                    <div className="tiles">
                      {services.map((x) => <a key={x.title} className="tile" href={waLink(`Assalamu alaikum, I would like to know more about ${x.title}.`)} target="_blank" rel="noopener noreferrer"><i className="squircle" aria-hidden><Icon name={x.icon as never} /></i><b>{x.title}</b><em>Tap to enquire</em></a>)}
                    </div>
                    <p className="mp-note">Acupressure and Hijama sessions are performed by trained practitioners with strict hygiene.</p>
                    <a className="pill soft" href={book} target="_blank" rel="noopener noreferrer">See availability</a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <Head eyebrow="Our process" title="How we work" />
            <ol className="steps">
              {steps.map(([t, d], i) => (
                <Reveal key={t} delay={i * 90}><li><span className="num">{i + 1}</span><h3>{t}</h3><p>{d}</p></li></Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section id="courses" className="sec botan">
          <Botanical seed={23} />
          <div className="wrap rel">
            <Reveal className="big-head light">
              <span className="eyebrow">Education &amp; training</span>
              <h2>Learn to care for your family, at home</h2>
              <p>Gain skills in Thibb, cupping therapy and clinical nutrition from an experienced practitioner.</p>
            </Reveal>
            <Reveal delay={100}><CourseTabs /></Reveal>
          </div>
        </section>

        <section id="about" className="sec">
          <div className="wrap about">
            <Reveal>
              <span className="eyebrow">About us</span>
              <h2>Wellness begins at home</h2>
              <div className="rule left" aria-hidden><i /></div>
              <p>At Madina Health &amp; Wellness Centre we provide holistic, personalised health care and training rooted in natural healing — combining modern dietetics, lifestyle therapy, Thibb, acupressure and cupping to address the root cause of illness.</p>
              <p>We teach time-tested practices of Thibb, Acupressure and Aromatherapy so everyday people can step into the role of a <b>“home therapist”</b> — confidently caring for themselves and their loved ones, and addressing minor ailments before they escalate.</p>
              <p className="quote">Compassionate, holistic care — always just a touch or a breath away.</p>
            </Reveal>
            <Reveal delay={120}>
              <div className="founder">
                <div className="portrait" aria-label="Photo of Syed Abdul Ahad (to be added)"><span>SA</span></div>
                <span className="eyebrow">Founder</span>
                <h3>Syed Abdul Ahad</h3>
                <small>M.Sc, M.Acu, DND, DCP</small>
                <p>With over 12 years of hands-on clinical experience, he combines evidence-based modern dietetics with traditional Islamic healing practices — treating patients across India &amp; abroad and training hundreds of practitioners.</p>
                <ul className="ticks">{founderPoints.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="sec sage">
          <div className="wrap">
            <Head eyebrow="Credentials" title="Certified & recognised" />
            <div className="grid cred-grid">
              {credentials.map(([a, b], i) => (
                <Reveal key={a} delay={i * 70}><div className="card cred"><span aria-hidden><Icon name="award" size={30} /></span><h3>{a}</h3><p>{b}</p></div></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <Head eyebrow="Kind words" title="Stories from our clients" />
            <div className="grid test-grid">
              {testimonials.map((t, i) => (
                <Reveal key={i} delay={i * 80}><figure className="card test"><blockquote>“{t.text}”</blockquote><figcaption><b>{t.name}</b> · {t.place}</figcaption></figure></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="sec sage">
          <div className="wrap narrow">
            <Head eyebrow="Questions" title="Frequently asked" />
            {faqs.map(([q, a]) => (
              <details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </section>

        <section id="contact" className="sec dark pattern">
          <div className="wrap contact">
            <Reveal>
              <span className="eyebrow">Visit or message us</span>
              <h2>Begin your healing journey</h2>
              <div className="rule left" aria-hidden><i /></div>
              <address>
                <b><MapPin size={14} aria-hidden /> Address</b>
                {site.address.map((l) => <span key={l}>{l}</span>)}
                <b><Clock size={14} aria-hidden /> Hours</b><span>{site.hours}</span>
                <b><Phone size={14} aria-hidden /> Phone</b><span>{site.phoneDisplay}</span>
              </address>
              <iframe title="Map to Madina Health & Wellness Centre" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`} />
            </Reveal>
            <Reveal delay={120}><div className="formcard"><h3>Send an enquiry</h3><ContactForm /></div></Reveal>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <b>{site.name}</b>
          <div className="socials">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram size={20} /></a>
            <a href={site.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><FaYoutube size={20} /></a>
            <a href={waLink("Assalamu alaikum")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp size={20} /></a>
          </div>
          <p>Approved &amp; recognised · Reg. No: 72/2016 · THAAHAA</p>
          <p className="disc">Information on this site is educational and is not a substitute for professional medical advice, diagnosis or emergency care. Consult your doctor before changing medication.</p>
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        </div>
      </footer>

      <a className="fab" href={book} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <FaWhatsapp size={30} aria-hidden />
      </a>
    </>
  );
}
