import { socialLinks } from '../data/socialLinks';
import { useFadeInOnScroll } from '../hooks/useFadeInOnScroll';

export default function Contact() {
  const { ref, isVisible } = useFadeInOnScroll();

  return (
    <section
      ref={ref}
      className={`section-container fade-in-section ${isVisible ? 'visible' : ''}`}
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="contact-section">
        <p className="section-kicker">Contact</p>
        <h2 id="contact-heading">Get in touch</h2>
        <div className="contact-cta">
          <p>For professional conversations, connect with me on one of these platforms.</p>
          <div className="contact-links">
            {socialLinks.map(({ href, label }) => (
              <a key={label} className="button primary" href={href} target="_blank" rel="noopener noreferrer">
                Connect on {label}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
