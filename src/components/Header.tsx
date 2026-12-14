import { useEffect, useState } from 'react';
import { CALENDLY_URL, NAV_LINKS } from '../data/site';
import { ArrowRight, Close, Menu } from './icons';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Underline the nav link for the section in view.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    NAV_LINKS.forEach(l => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' menu-open' : ''}`}>
        <div className="wrap">
          <a href="#top" className="logo" aria-label="Thelbert Desoloc, back to top">
            Thelbert<i>.</i>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {NAV_LINKS.map(l => (
              <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'is-active' : undefined}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="nav-right">
            <span className="status label">
              <span className="dot" aria-hidden="true" />
              Available for projects
            </span>
            <a className="btn btn-primary btn-nav" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              Book a call <ArrowRight />
            </a>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen(o => !o)}
            >
              {open ? <Close /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
          {NAV_LINKS.map(l => (
            <a key={l.id} className="m-link" href={`#${l.id}`} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a className="btn btn-primary" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            Book a call <ArrowRight />
          </a>
        </nav>
      )}
    </>
  );
}
