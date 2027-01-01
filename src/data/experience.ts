export interface CareerEntry {
  id: string;
  company: string;
  position: string;
  duration: string;
  type: 'education' | 'co-op' | 'full-time';
  summary: string;
  achievements: string[];
}

export const experiences: CareerEntry[] = [
  {
    id: 'ross-full-time',
    company: 'Ross Video',
    position: 'Software Developer',
    duration: 'May 2025 – Present',
    type: 'full-time',
    summary: 'Building and maintaining the Dashboard product while supporting release delivery and modernization.',
    achievements: [
      'Led the development and release of Dashboard v9.16, owning the dot release lifecycle and resolving 10 feature and bug fixes while serving as Scrum Master.',
      'Resolved a Windows Server compatibility issue that blocked Dashboard v9.16 from launching, enabling deployment for affected customers.',
      'Supported migrations from Java 8 to Java 21, Eclipse 3 to Eclipse 4.x, and ANT to Gradle, and led Robot Framework automation updates.',
    ],
  },
  {
    id: 'carleton-university',
    company: 'Carleton University',
    position: 'Computer Science · Teaching Assistant',
    duration: 'Graduated 2025',
    type: 'education',
    summary: 'Completed a Computer Science degree and supported the Programming Paradigms course (COMP 3007).',
    achievements: [
      'Assisted with teaching Haskell and Golang, and graded student assignments and quizzes.',
    ],
  },
  {
    id: 'ross-coop-2024',
    company: 'Ross Video',
    position: 'Software Developer · Full Stack Co-op',
    duration: 'May 2024 – Aug 2024',
    type: 'co-op',
    summary: 'Improved authentication feedback and access delegation in Java REST APIs.',
    achievements: [
      'Implemented error handling for OAuth 2.0 authentication failures and invalid login credentials.',
      'Improved security and usability with secure access delegation and clearer guidance for error pop-ups.',
    ],
  },
  {
    id: 'ross-coop-2023',
    company: 'Ross Video',
    position: 'Full Stack Developer · Co-op',
    duration: 'May 2023 – Aug 2023',
    type: 'co-op',
    summary: 'Contributed to full-stack product development during a software development co-op.',
    achievements: [],
  },
  {
    id: 'ross-coop-2022',
    company: 'Ross Video',
    position: 'Device Simulation Developer · Co-op',
    duration: 'Sep 2022 – Apr 2023',
    type: 'co-op',
    summary: 'Worked on device simulation software as part of an early co-op placement.',
    achievements: [],
  },
];
