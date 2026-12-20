import Header from "@/components/Header";
import Stats from "@/components/Stats";
import Reveal from "@/components/Reveal";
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
      <Header />
      <main id="top">
        <section className="hero">
          <div className="wrap hero-in">
            <div className="hero-copy">
              <span className="bismillah" lang="ar" dir="rtl">بسم الله الرحمن الرحيم</span>
              <h1>Heal naturally.<br /><em>Live fully.</em></h1>
              <p>One-on-one personalised diet plans, lifestyle therapy, acupressure &amp; cupping therapy (Hijama) — to improve your health and heal a number of modern-day diseases, naturally.</p>
              <div className="cta-row">
                <a className="btn btn-gold" href={book} target="_blank" rel="noopener noreferrer">Book on WhatsApp</a>
                <a className="btn btn-ghost" href="#courses">Explore Courses</a>
              </div>
              <ul className="chips">
                <li>✓ Online &amp; in-clinic</li><li>✓ 12+ years experience</li><li>✓ Registered practitioner</li>
              </ul>
            </div>
            <div className="hero-art" aria-hidden>
              <div className="orb o1" /><div className="orb o2" />
              <div className="glass consult">
                <div className="c-top"><span className="avatar">SA</span><div><b>Online Consultation</b><small>with Syed Abdul Ahad</small></div><span className="live">● Live</span></div>
                <div className="slots"><span>10:00</span><span className="on">11:30</span><span>02:00</span><span>04:30</span></div>
                <div className="c-row"><span>🥗 Diet</span><span>🤲 Acupressure</span><span>🏺 Hijama</span></div>
                <div className="c-btn">Book your slot →</div>
              </div>
              <div className="glass float f1">4.8★<small>Google rating</small></div>
              <div className="glass float f2">5000+<small>Happy clients</small></div>
              <div className="glass float f3">🌿 100% natural<small>Root-cause care</small></div>
            </div>
          </div>
        </section>

        <Stats />

        <section id="conditions" className="sec">
          <div className="wrap">
            <Head eyebrow="What we help with" title="Conditions we care for" sub="From metabolic disorders to chronic pain — our holistic therapies are designed to heal naturally and sustainably." />
            <div className="grid cond-grid">
              {conditions.map(([t, s], i) => (
                <Reveal key={t} delay={(i % 4) * 70}><div className="card cond"><span className="dot" aria-hidden>✦</span><h3>{t}</h3><p>{s}</p></div></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="sec sage pattern">
          <div className="wrap">
            <Head eyebrow="Our services" title="Care rooted in tradition, guided by science" sub="We combine modern dietetics with Thibb, acupressure and cupping to address the root cause of illness — not just symptoms." />
            <div className="grid svc-grid">
              {services.map((s, i) => (
                <Reveal key={s.title} delay={i * 80}><div className="card svc"><div className="ico" aria-hidden>{s.icon}</div><h3>{s.title}</h3><p>{s.text}</p></div></Reveal>
              ))}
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

        <section id="courses" className="sec dark pattern">
          <div className="wrap">
            <Head light eyebrow="Education & training" title="Health courses we offer" sub="Gain skills in Thibb, cupping therapy and clinical nutrition from an experienced practitioner." />
            <div className="grid course-grid">
              {courses.map((c, i) => (
                <Reveal key={c.title} delay={i * 90}>
                  <article className="course">
                    <span className="badge">Home Therapist Programme</span>
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                    <ul className="tags">{c.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                    <a className="btn btn-gold" target="_blank" rel="noopener noreferrer" href={waLink(`Assalamu alaikum, I'd like to enquire about the "${c.title}".`)}>Enquire Now</a>
                  </article>
                </Reveal>
              ))}
            </div>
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
                <Reveal key={a} delay={i * 70}><div className="card cred"><span aria-hidden>🏅</span><h3>{a}</h3><p>{b}</p></div></Reveal>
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
                <b>Address</b>
                {site.address.map((l) => <span key={l}>{l}</span>)}
                <b>Hours</b><span>{site.hours}</span>
                <b>Phone</b><span>{site.phoneDisplay}</span>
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
          <p>Approved &amp; recognised · Reg. No: 72/2016 · THAAHAA</p>
          <p className="disc">Information on this site is educational and is not a substitute for professional medical advice, diagnosis or emergency care. Consult your doctor before changing medication.</p>
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        </div>
      </footer>

      <a className="fab" href={book} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-2.9-.4-4.100-1.100l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.100-.7.800-.8 1-.3.100-.5 0a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.200-.4.700-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 3 3 0 0 0-.9 2.200 5.200 5.200 0 0 0 1.100 2.800 11.900 11.900 0 0 0 4.600 4c1.700.7 2.400.8 3.200.6a2.700 2.700 0 0 0 1.800-1.200 2.200 2.200 0 0 0 .2-1.200c-.1-.1-.3-.2-.5-.3z"/></svg>
      </a>
    </>
  );
}
