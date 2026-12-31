import { useState } from 'react';
import { socialLinks } from '../data/socialLinks';

interface Props {
  smoothScroll: (id: string) => void;
  active: string;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function Navbar({ smoothScroll, active, theme, toggleTheme }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Me' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact Me' },
    { id: 'social', label: 'Social' },
  ];

  return (
    <nav className="navbar" aria-label="Main navigation">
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
            aria-current={active === id ? 'page' : undefined}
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
        <button
          className="theme-toggle nav-button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title="Toggle theme"
          aria-pressed={theme === 'dark'}
        >
          {theme === 'dark' ? '🌞' : '🌙'}
        </button>
      </div>
    </nav>
  );
}
