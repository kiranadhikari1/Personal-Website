import { useState } from 'react';
import { skillCategories, skillEvidence, type SkillCategory } from '../data/skillEvidence';

export default function SkillExplorer() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>(skillCategories[0]);
  const [selectedSkillName, setSelectedSkillName] = useState(skillEvidence[0].name);
  const visibleSkills = skillEvidence.filter((skill) => skill.category === activeCategory);
  const selectedSkill = visibleSkills.find((skill) => skill.name === selectedSkillName) ?? visibleSkills[0];

  const chooseCategory = (category: SkillCategory) => {
    setActiveCategory(category);
    const firstSkill = skillEvidence.find((skill) => skill.category === category);
    if (firstSkill) setSelectedSkillName(firstSkill.name);
  };

  return (
    <div className="skill-explorer">
      <div className="skill-category-controls" role="group" aria-label="Filter skills by category">
        {skillCategories.map((category) => (
          <button
            key={category}
            type="button"
            className={`skill-category-button ${activeCategory === category ? 'active' : ''}`}
            aria-pressed={activeCategory === category}
            onClick={() => chooseCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="skill-explorer-content">
        <div className="skill-options" role="group" aria-label={`${activeCategory} skills`}>
          {visibleSkills.map((skill) => (
            <button
              key={skill.name}
              type="button"
              className={`skill-option ${selectedSkill.name === skill.name ? 'active' : ''}`}
              aria-pressed={selectedSkill.name === skill.name}
              onClick={() => setSelectedSkillName(skill.name)}
            >
              <span className="skill-option-mark" aria-hidden="true">{skill.mark}</span>
              <span>{skill.name}</span>
            </button>
          ))}
        </div>

        <article className="skill-evidence" aria-live="polite" aria-atomic="true">
          <p className="skill-evidence-kicker">Project evidence</p>
          <h4>{selectedSkill.name}</h4>
          <p className="skill-evidence-summary">{selectedSkill.summary}</p>
          <div className="skill-evidence-projects" aria-label="Projects and experience">
            {selectedSkill.usedIn.map((item) => (
              <span key={item} className="skill-evidence-tag">{item}</span>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
