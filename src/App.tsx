import React from 'react';
import Navbar from './components/Navbar';
import Landing from './sections/Landing';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Social from './sections/Social';
import About from './sections/About';

export default function App() {
  const smoothScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const [active, setActive] = React.useState('home');
  React.useEffect(() => {
    const sectionIds = ['home', 'about', 'projects', 'contact'];
    let frame = 0;

    const updateActiveSection = () => {
      const navbarBottom = document.querySelector<HTMLElement>('.navbar')?.getBoundingClientRect().bottom ?? 0;
      const activationLine = navbarBottom + 12;
      let currentSection = sectionIds[0];

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= activationLine) {
          currentSection = id;
        }
      }

      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        currentSection = 'contact';
      }

      setActive(currentSection);
    };

    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const [theme, setTheme] = React.useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  React.useEffect(() => {
    document.body.classList.toggle('dark-theme', theme === 'dark');
    document.body.classList.toggle('light-theme', theme === 'light');
  }, [theme]);

  return (
    <>
      <a className="skip-link" href="#home">Skip to content</a>
      <Navbar smoothScroll={smoothScroll} active={active} theme={theme} toggleTheme={toggleTheme} />
      <Landing smoothScroll={smoothScroll} />
      <About />
      <Projects />
      <Contact />
      <Social />
    </>
  );
}
