export type SkillCategory = 'Frontend' | 'Backend & languages' | 'Cloud & tools';

export interface SkillEvidence {
  name: string;
  mark: string;
  category: SkillCategory;
  summary: string;
  usedIn: string[];
}

export const skillCategories: SkillCategory[] = [
  'Frontend',
  'Backend & languages',
  'Cloud & tools',
];

export const skillEvidence: SkillEvidence[] = [
  {
    name: 'React',
    mark: 'R',
    category: 'Frontend',
    summary: 'Building interactive interfaces for this portfolio and a themed restaurant website.',
    usedIn: ['Personal Website', 'Yukihira Themed Website'],
  },
  {
    name: 'TypeScript',
    mark: 'TS',
    category: 'Frontend',
    summary: 'Used across this portfolio’s React components, sections, and interactive features.',
    usedIn: ['Personal Website'],
  },
  {
    name: 'JavaScript',
    mark: 'JS',
    category: 'Frontend',
    summary: 'Used to implement browser interactions and progress tracking in a game checklist.',
    usedIn: ['Elden Ring Boss Checklist'],
  },
  {
    name: 'CSS / SCSS',
    mark: '{ }',
    category: 'Frontend',
    summary: 'Styling responsive layouts, theme systems, and interactive states across web projects.',
    usedIn: ['Personal Website', 'Elden Ring Boss Checklist', 'Yukihira Themed Website'],
  },
  {
    name: 'HTML5',
    mark: 'HTML',
    category: 'Frontend',
    summary: 'Structuring the browser-based interfaces used by personal web projects.',
    usedIn: ['Elden Ring Boss Checklist', 'Yukihira Themed Website'],
  },
  {
    name: 'Java',
    mark: 'J',
    category: 'Backend & languages',
    summary: 'Used with Spring Boot and REST APIs, including product work at Ross Video.',
    usedIn: ['Ross Video Dashboard', 'Selenium Automated Web Game'],
  },
  {
    name: 'Node.js',
    mark: 'N',
    category: 'Backend & languages',
    summary: 'Included in the web game automation project alongside Java, Spring Boot, and Selenium.',
    usedIn: ['Selenium Automated Web Game'],
  },
  {
    name: 'Python',
    mark: 'Py',
    category: 'Backend & languages',
    summary: 'Used for browser automation and a cloud deployment comparison project.',
    usedIn: ['Selenium Automated Web Game', 'SCMS & C-V2X in QNX vs Cloud'],
  },
  {
    name: 'C++',
    mark: 'C++',
    category: 'Backend & languages',
    summary: 'Used to build simulation projects, including an elevator model and a device simulator.',
    usedIn: ['Elevator Simulation', 'Neureset Device Simulator'],
  },
  {
    name: 'AWS',
    mark: 'AWS',
    category: 'Cloud & tools',
    summary: 'Explored cloud deployment as part of a comparison with QNX for SCMS and C-V2X.',
    usedIn: ['SCMS & C-V2X in QNX vs Cloud'],
  },
  {
    name: 'Git',
    mark: 'Git',
    category: 'Cloud & tools',
    summary: 'Used to version and maintain the source for the portfolio and project repositories.',
    usedIn: ['Personal Website', 'Project repositories'],
  },
];
