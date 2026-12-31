import { Link } from 'react-router-dom';
import { experiences } from '../data/experience';
import { techStack } from '../data/techStack';

export default function Resume() {
  return (
    <main className="resume-page">
      <header className="resume-header">
        <Link to="/" className="resume-back-link">← Back to portfolio</Link>
        <p className="section-kicker">Professional profile</p>
        <h1>Kiran Adhikari</h1>
        <p className="resume-summary">
          Full-stack software developer and Carleton University Computer Science graduate.
        </p>
      </header>

      <section className="resume-section" aria-labelledby="resume-experience-heading">
        <h2 id="resume-experience-heading">Experience</h2>
        <div className="resume-experience-list">
          {experiences.map((experience) => (
            <article className="resume-experience" key={experience.id}>
              <div>
                <h3>{experience.position}</h3>
                <p>{experience.company}</p>
              </div>
              <div className="resume-experience-meta">
                <span>{experience.duration}</span>
                <span className={`type ${experience.type}`}>{experience.type}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="resume-section" aria-labelledby="resume-education-heading">
        <h2 id="resume-education-heading">Education</h2>
        <article className="resume-experience">
          <div>
            <h3>Carleton University</h3>
            <p>Computer Science</p>
          </div>
        </article>
      </section>

      <section className="resume-section" aria-labelledby="resume-skills-heading">
        <h2 id="resume-skills-heading">Technical skills</h2>
        <ul className="resume-skills">
          {techStack.map(({ name }) => <li key={name}>{name}</li>)}
        </ul>
      </section>
    </main>
  );
}
