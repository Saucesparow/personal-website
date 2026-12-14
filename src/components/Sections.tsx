import { useRef, useState } from 'react';
import {
  CALENDLY_URL,
  CASE_STUDIES,
  EMAIL,
  EXTRA_CLIENTS,
  JOBS,
  NAV_LINKS,
  PHONE,
  PHONE_HREF,
  PORTFOLIO_URL,
  PROCESS_STEPS,
  RESUME_URL,
  SERVICES,
  SKILLS,
  TESTIMONIALS,
  TOOLS,
} from '../data/site';
import { ArrowRight, ArrowUpRight, Calendar, Check, Download, Pin, Plus } from './icons';

const pad = (n: number) => String(n).padStart(2, '0');

/** Companies with a logo come first, then those without (order otherwise kept). */
const JOBS_WITH_LOGOS_FIRST = [...JOBS.filter(j => j.logo), ...JOBS.filter(j => !j.logo)];

/* ── Client ticker ─────────────────────────────────────────── */
export function Clients() {
  const names = [...JOBS.map(j => j.company), ...EXTRA_CLIENTS];
  return (
    <section className="clients" aria-label="Clients">
      <p className="label">Trusted by the teams I've built systems for</p>
      <div className="marquee">
        <div className="marquee-track">
          {[0, 1].map(copy => (
            <div key={copy} aria-hidden={copy === 1}>
              {names.map(n => (
                <span key={n}>
                  {n} <i>✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Selected work ─────────────────────────────────────────── */
export function Work() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="sec-head" data-scroll>
          <div>
            <span className="label eyebrow">Portfolio</span>
            <h2 className="display h2">Selected work</h2>
          </div>
          <p className="muted">Systems, funnels and automations I've shipped for real businesses.</p>
        </div>

        <div className="work-grid">
          {CASE_STUDIES.map((c, i) => (
            <article className="card" key={c.name} data-scroll>
              <div className="thumb">
                <span className="tab">{pad(i + 1)}</span>
                {c.image ? (
                  <img src={c.image} alt={`Screenshot: ${c.name}`} width={1200} height={600} loading="lazy" />
                ) : (
                  <span className="thumb-word" aria-hidden="true">{c.tag}</span>
                )}
              </div>
              <div className="card-body">
                <h3 className="display">{c.name}</h3>
                <p>{c.desc}</p>
                <div className="chips">
                  {c.chips.map(ch => (
                    <span className="chip" key={ch}>{ch}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="work-more">
          <a className="link-caps" href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">
            See the full portfolio <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── About, services, process ─────────────────────────────── */
export function About() {
  const quote = TESTIMONIALS[0]!;
  return (
    <section className="section" id="about">
      <div className="wrap">
        <div className="about-top">
          <div className="bio" data-scroll>
            <span className="label eyebrow">About</span>
            <h2 className="display h2">Systems that run while you sleep</h2>
            <p>
              As a GoHighLevel &amp; Automation Specialist, I build and manage CRM architectures, automated
              workflows and client operations so your business scales reliably, without the chaos.
            </p>
            <p>
              I find the manual work slowing your team down and replace it with connected, intelligent systems:
              pipelines that never drop a lead, funnels that convert, and AI workflows that do the busywork.
            </p>
            <p className="where">
              <Pin /> Philippines · Working remotely worldwide
            </p>
            <a className="btn btn-outline" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
              <Download /> View my resume
            </a>
          </div>

          <div data-scroll>
            <div className="skill-group">
              <h3>What I do</h3>
              <p>The core of every build: CRM, funnels, automation and growth.</p>
              <div className="chips">
                {SKILLS.map(s => (
                  <span className="chip" key={s}>{s}</span>
                ))}
              </div>
            </div>
            <div className="skill-group">
              <h3>Tools I use</h3>
              <p>The stack I build on day to day.</p>
              <div className="chips">
                {TOOLS.map(t => (
                  <span className="chip chip-tool" key={t.name}>
                    <img src={t.logo} alt="" width={16} height={16} loading="lazy" />
                    {t.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="about-bottom">
          <div data-scroll id="services">
            <h3 className="display" style={{ fontSize: 26 }}>Services</h3>
            <ul className="services">
              {SERVICES.map(s => (
                <li key={s.title}>
                  <h4>{s.title}</h4>
                  <p>{s.outcome}</p>
                </li>
              ))}
            </ul>
          </div>

          <div data-scroll>
            <h3 className="display" style={{ fontSize: 26 }}>How I work</h3>
            <ol className="steps">
              {PROCESS_STEPS.map((s, i) => (
                <li key={s.title}>
                  <span className="step-n">{pad(i + 1)}</span>
                  <div>
                    <strong>{s.title}</strong>
                    <span>{s.text}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div data-scroll>
            <figure className="quote">
              <span className="quote-mark" aria-hidden="true">“</span>
              <blockquote className="q">{quote.quote}</blockquote>
              <cite>
                {quote.name} · {quote.title}
              </cite>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Experience + testimonials ─────────────────────────────── */
export function Proof() {
  return (
    <section className="section proof" id="experience">
      <div className="wrap proof-grid">
        <div data-scroll>
          <span className="label eyebrow">Experience</span>
          <h2 className="display h2">Where I've worked</h2>
          <ul className="jobs">
            {JOBS_WITH_LOGOS_FIRST.map((j, i) => (
              <li key={j.company}>
                <details open={i === 0}>
                  <summary>
                    <span className="job-head">
                      {j.logo ? (
                        <img className="job-logo" src={j.logo} alt="" width={40} height={40} loading="lazy" />
                      ) : null}
                      <span>
                        <span className="job-name">{j.company}</span>
                        <span className="job-role">{j.role}</span>
                      </span>
                    </span>
                    <Plus className="job-plus" />
                  </summary>
                  <ul className="job-points">
                    {j.points.map(p => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </details>
              </li>
            ))}
          </ul>
        </div>

        <div data-scroll>
          <span className="label eyebrow">Testimonials</span>
          <h2 className="display h2">What clients say</h2>
          <div className="t-grid">
            {TESTIMONIALS.slice(1).map(t => (
              <figure className="t-card" key={t.name}>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  <span className="t-avatar" aria-hidden="true">{t.initials}</span>
                  <span>
                    <span className="t-name">{t.name}</span>
                    <span className="t-title">{t.title}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Contact ───────────────────────────────────────────────── */
export function Contact() {
  const [toast, setToast] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setToast(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setToast(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section className="section" id="contact">
      <div className="wrap contact-grid">
        <div className="contact-copy" data-scroll>
          <span className="label eyebrow">Contact</span>
          <h2 className="display h2">Let's build your system</h2>
          <p className="sub">
            When manual tasks are slowing your business down, I'll create the systems that streamline operations and
            support seamless growth.
          </p>
          <ul className="contact-list">
            <li>
              <button type="button" className="copy-btn" onClick={copyEmail} aria-label={`Copy email ${EMAIL}`}>
                {EMAIL}
                <span className="copy-tag">Copy</span>
              </button>
            </li>
            <li>
              <span className="dot" aria-hidden="true" />
              <a href={PHONE_HREF}>{PHONE}</a>
            </li>
            <li>
              <span className="dot" aria-hidden="true" />
              <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">
                Portfolio folder ↗
              </a>
            </li>
          </ul>
        </div>

        <div className="book" data-scroll>
          <span className="label eyebrow">Free 30-minute call</span>
          <h3 className="display">Book a discovery call</h3>
          <p>Pick a time that suits you. We'll map out where your business is losing time and leads.</p>
          <ol className="steps">
            {['Choose a slot', 'Walk me through your setup', 'Get a clear plan'].map((s, i) => (
              <li key={s}>
                <span className="step-n">{pad(i + 1)}</span>
                <div>
                  <strong>{s}</strong>
                </div>
              </li>
            ))}
          </ol>
          <div className="book-cta">
            <a className="btn btn-primary" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              <Calendar /> Book a call
            </a>
            <a className="btn btn-outline" href={`mailto:${EMAIL}?subject=Project%20inquiry`}>
              Send an email <ArrowRight />
            </a>
          </div>
        </div>
      </div>

      <div className={`toast${toast ? ' show' : ''}`} role="status" aria-live="polite">
        <Check /> Email copied
      </div>
    </section>
  );
}

/* ── Footer ────────────────────────────────────────────────── */
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>© {new Date().getFullYear()} Thelbert Desoloc · Systems &amp; Automation</p>
        <nav aria-label="Footer">
          {NAV_LINKS.map(l => (
            <a key={l.id} href={`#${l.id}`}>{l.label}</a>
          ))}
          <a href="#top">Back to top ↑</a>
        </nav>
      </div>
    </footer>
  );
}
