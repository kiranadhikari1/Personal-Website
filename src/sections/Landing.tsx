interface Props {
  smoothScroll: (id: string) => void;
}

export default function Landing({ smoothScroll }: Props) {
  return (
    <main className="landing" id="home" aria-labelledby="landing-title">
      <div className="landing-container">
        <div className="landing-content">
          <p className="landing-eyebrow">Full-stack software developer</p>
          <h1 className="landing-title" id="landing-title">Hi, I’m Kiran Adhikari.</h1>
          <p className="landing-subtitle">
            I build software and enjoy exploring the technology behind it.
          </p>

          <div className="button-group">
            <button className="button primary" onClick={() => smoothScroll('projects')}>
              View projects
            </button>
            <button className="button secondary" onClick={() => smoothScroll('contact')}>
              Get in touch
            </button>
          </div>

          <button
            className="scroll-down-indicator"
            onClick={() => smoothScroll('about')}
            aria-label="Scroll to about me"
          >
            <span aria-hidden="true">↓</span>
          </button>
        </div>
      </div>
    </main>
  );
}
