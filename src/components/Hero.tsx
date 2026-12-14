import { CALENDLY_URL, EXTRA_CLIENTS, HERO_ROLES, JOBS } from '../data/site';
import { ArrowRight, Bolt, Calendar, Layers, Pin, Users } from './icons';

const FACTS = [
  { icon: <Layers />, label: 'Specialty', value: 'GoHighLevel systems' },
  { icon: <Bolt />, label: 'Automation', value: 'n8n + Claude AI' },
  { icon: <Users />, label: 'Teams served', value: `${JOBS.length + EXTRA_CLIENTS.length} companies` },
  { icon: <Pin />, label: 'Based in', value: 'Philippines · Remote' },
];

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="ghost" aria-hidden="true">Thelbert</div>

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hello e" style={{ ['--i' as string]: 0 }}>Hello, I'm</p>
          <h1 className="display hero-name e" style={{ ['--i' as string]: 1 }}>
            Thelbert
            <br />
            Desoloc
          </h1>
          <p className="role e" style={{ ['--i' as string]: 2 }}>Systems &amp; Automation Specialist</p>
          <p className="byline e" style={{ ['--i' as string]: 3 }}>{HERO_ROLES.join(' · ')}</p>
          <p className="lede e" style={{ ['--i' as string]: 4 }}>
            I build the systems that let your business scale.{' '}
            <span>CRM workflows, automation and funnels, without the chaos.</span>
          </p>
          <div className="hero-cta e" style={{ ['--i' as string]: 5 }}>
            <a className="btn btn-primary" href="#work">
              View my work <ArrowRight />
            </a>
            <a className="btn btn-outline" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              <Calendar /> Book a call
            </a>
          </div>
        </div>

        <figure className="hero-portrait e" style={{ ['--i' as string]: 2 }}>
          <img
            src="/images/thelbert-hero.png"
            alt="Thelbert Desoloc in a black suit and tie, smiling"
            width={876}
            height={1200}
            fetchPriority="high"
          />
        </figure>

        <ul className="facts">
          {FACTS.map((f, i) => (
            <li key={f.label} className="e" style={{ ['--i' as string]: 4 + i }}>
              <span className="fact-ico">{f.icon}</span>
              <span>
                <span className="fact-label">{f.label}</span>
                <span className="fact-val">{f.value}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
