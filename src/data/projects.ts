export interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live?: string;
  icon?: string;
}

const eldenringLogo = `${import.meta.env.BASE_URL}eldenRingLogo.png`;

export const projects: Project[] = [
  {
    title: 'DevPilot',
    description:
      'A local-first developer assistant concept featuring a responsive dashboard for exploring repositories, with a dark developer-focused interface and an AI chat preview.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/kiranadhikari1/devpilot',
    icon: '🚀'
  },
  {
    title: 'The Lands Between – Elden Ring Tracker',
    description:
      'An interactive Elden Ring progression tracker for boss defeats, story and overall completion, attempts, and defeat levels. Search and filter encounters by region, then export or restore a portable progress backup.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Local Storage', 'JSON'],
    github: 'https://github.com/kiranadhikari1/eldenRing_bossChecklist',
    icon: eldenringLogo
  },
  {
    title: 'PokeDataDex',
    description:
      'A Pokémon field guide and Trainer Card creator featuring Pokémon search, type filtering, detailed stats, favourites, team building, and downloadable custom Trainer Cards.',
    tech: ['React', 'TypeScript', 'PokéAPI', 'Vite', 'HTML', 'CSS'],
    github: 'https://github.com/kiranadhikari1/PokeDataDex',
    icon: '⚡'
  },
  {
    title: 'Neureset Device Simulator',
    description:
      'Simulates hardware interaction for the Neureset medical device.',
    tech: ['C++', 'QT'],
    github: 'https://github.com/kiranadhikari1/Neureset-Device-Simulator',
    icon: '🧠'
  },
  {
    title: 'ARK: Survival Ascended Server Manager',
    description:
      'A Windows command-line tool for managing dedicated ARK servers, including installation and updates, server configuration, mod management, automated backups, RCON administration, and log monitoring.',
    tech: ['Python', 'PowerShell', 'SteamCMD', 'RCON'],
    github: 'https://github.com/kiranadhikari1/Ark-Survival-Ascended-Server-Manager',
    icon: '🦖'
  },
  {
    title: 'SCMS & C-V2X in QNX vs Cloud',
    description:
      'Comparison of QNX vs cloud deployment for SCMS and C-V2X systems.',
    tech: ['Python', 'QNX', 'AWS', 'C'],
    github: 'https://github.com/kiranadhikari1/SCMS-and-C-V2X-In-QNX-vs-Cloud-Deployment',
    icon: '☁️'
  }
];
