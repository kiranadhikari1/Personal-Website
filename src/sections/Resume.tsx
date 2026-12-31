import { Link } from 'react-router-dom';

const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

export default function Resume() {
  return (
    <main className="resume-page">
      <header className="resume-header">
        <Link to="/" className="resume-back-link">← Back to portfolio</Link>
        <div className="resume-heading-row">
          <div>
            <p className="section-kicker">Professional profile</p>
            <h1>Resume</h1>
          </div>
          <a className="button primary" href={resumeUrl} target="_blank" rel="noopener noreferrer">
            Open PDF
            <span className="visually-hidden"> in a new tab</span>
          </a>
        </div>
      </header>

      <div className="resume-viewer">
        <iframe
          src={`${resumeUrl}#toolbar=0&navpanes=0&view=FitH`}
          title="Kiran Adhikari resume"
          className="resume-frame"
        />
      </div>
    </main>
  );
}
