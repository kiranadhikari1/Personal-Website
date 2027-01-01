import { useEffect, useState } from 'react';
import { socialLinks } from '../data/socialLinks';
import ThemeToggle from './ThemeToggle';

interface Props {
  smoothScroll: (id: string) => void;
  active: string;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function Navbar({ smoothScroll, active, theme, toggleTheme }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const updateScrollState = () => {
      frame = 0;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100)) : 0;
      setScrollProgress(Math.round(progress * 10) / 10);
      setIsCompact(window.scrollY > 72);
    };

    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Me' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact Me' },
  ];

  return (
    <nav className={`navbar ${isCompact ? 'is-compact' : ''}`} aria-label="Main navigation">
      <button
        type="button"
        className="nav-logo"
        onClick={() => { smoothScroll('home'); setMenuOpen(false); }}
        aria-label="Go to Home"
      >
        Kiran Adhikari
      </button>

      <button
        type="button"
        className="menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span aria-hidden="true">{menuOpen ? 'Close' : 'Menu'}</span>
      </button>

      <div id="primary-navigation" className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
        {navItems.map(({ id, label }) => (
          <button
            key={id}
            className={`nav-button ${active === id ? 'active' : ''}`}
            onClick={() => { smoothScroll(id); setMenuOpen(false); }}
            aria-current={active === id ? 'location' : undefined}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="nav-socials" aria-label="Social media links">
        {socialLinks.map(({ href, label, svgPath }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="nav-social-link"
          >
            <svg height="24" width="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
              <path d={svgPath} />
            </svg>
          </a>
        ))}
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </div>
      <div
        className="scroll-progress"
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuetext={`${Math.round(scrollProgress)}% of page scrolled`}
      >
        <span className="scroll-progress-bar" style={{ transform: `scaleX(${scrollProgress / 100})` }} />
      </div>
    </nav>
  );
}
