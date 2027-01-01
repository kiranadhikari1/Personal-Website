import React from 'react';
import AimTrainer from './AimTrainer';
import { socialLinks } from '../data/socialLinks';
import ThemeToggle from '../components/ThemeToggle';
import { useTheme } from '../hooks/useTheme';

const steamProfileUrl = 'https://steamcommunity.com/profiles/76561198133088946/';
const asset = (filename: string) => `${import.meta.env.BASE_URL}${filename}`;

const profileStats = [
  { label: 'Steam level', value: '18' },
  { label: 'Games', value: '55' },
  { label: 'Years of service', value: '12' },
  { label: 'Badges', value: '16' },
  { label: 'DLC', value: '40' },
  { label: 'Reviews', value: '10' },
  { label: 'On wishlist', value: '2' },
  { label: 'Videos', value: '4' },
];

const featuredGames = [
  { name: 'Elden Ring', playtime: '117.2', image: 'eldenring.png' },
  { name: 'Terraria', playtime: '355.8', image: 'terraria.png' },
  { name: 'Cyberpunk 2077', playtime: '34.6', image: 'cyberpunk.png' },
  { name: 'ARK: Survival Evolved', playtime: '1352.6', image: 'ark.png' },
  { name: 'Dead by Daylight', playtime: '443.3', image: 'dbd.png' },
  { name: "Assassin's Creed Origins", playtime: '41.4', image: 'aco.png' },
  { name: 'Smite', playtime: '2074.6', image: 'smite.png' },
  { name: 'Deadlock', playtime: '748.2', image: 'deadlock.png' },
];

const recentActivity = [
  {
    name: 'Star Wars: The Old Republic',
    playtime: '147 hrs',
    lastPlayed: 'Dec 31',
    achievements: { unlocked: 133, total: 231, rare: 110 },
  },
  {
    name: 'Wuthering Waves',
    playtime: '191 hrs',
    lastPlayed: 'Dec 28',
  },
  {
    name: 'Assassin’s Creed Valhalla',
    playtime: '29 hrs',
    lastPlayed: 'Dec 24',
    achievements: { unlocked: 5, total: 94 },
  },
  {
    name: 'Deadlock',
    playtime: '748.2 hrs',
    lastPlayed: 'Nov 7',
  },
];

const competitiveHighlights = [
  {
    game: 'Valorant',
    rank: 'Diamond 3',
    description: 'Highest rank achieved',
    image: 'valorant.png',
  },
  {
    game: 'Smite',
    rank: 'Grandmaster',
    description: 'Beta tester',
    image: 'smite.png',
  },
  {
    game: 'Marvel Rivals',
    rank: 'Grandmaster 1',
    description: 'Highest rank achieved',
    image: 'marvelrivals.png',
  },
  {
    game: 'Deadlock',
    rank: 'Oracle',
    description: 'Highest rank achieved',
    image: 'deadlock.png',
  },
];

export default function Gaming() {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Me' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact Me' },
    { id: 'social', label: 'Social' },
  ];

  const { theme, toggleTheme } = useTheme();

  const goHome = (id?: string) => {
    window.location.hash = '#/';
    window.scrollTo(0, 0);

    if (id) {
      setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        }
      }, 50);
    }
  };

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <nav className="navbar" aria-label="Gaming navigation">
        <button
          type="button"
          className="nav-logo"
          onClick={() => goHome()}
          aria-label="Go to portfolio home"
        >
          Kiran Adhikari
        </button>

        <div className="nav-links">
          {navItems.map(({ id, label }) => (
            <button key={id} className="nav-button" onClick={() => goHome(id)}>
              {label}
            </button>
          ))}
        </div>

        <div className="nav-socials" aria-label="Social media links">
          {socialLinks.slice(0, 2).map(({ href, label, svgPath }) => (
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
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>
      </nav>

      <main className="section-container gaming-page">
        <header className="gaming-header">
          <div className="gaming-profile-identity">
            <img
              src={asset('steampfp.png')}
              className="gaming-profile-photo"
              alt="KingOfGames Steam avatar"
            />
            <div className="gaming-profile-copy">
              <p className="gaming-eyebrow">Gaming profile</p>
              <h1>KingOfGames</h1>
              <p className="gaming-profile-summary">Steam level 18 <span aria-hidden="true">·</span> 12 years on Steam</p>
              <a className="gaming-profile-link" href={steamProfileUrl} target="_blank" rel="noopener noreferrer">
                View Steam profile <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="aim-trainer-wrap">
            <AimTrainer />
          </div>
        </header>

        <section className="gaming-panel steam-stats" aria-labelledby="steam-stats-heading">
          <div className="gaming-section-heading">
            <div>
              <h2 id="steam-stats-heading">Steam snapshot</h2>
            </div>
          </div>
          <div className="stats-grid">
            {profileStats.map(({ label, value }) => (
              <article key={label} className="stat-card">
                <div className="stat-number">{value}</div>
                <div className="stat-label">{label}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="gaming-panel favorite-games" aria-labelledby="featured-games-heading">
          <div className="gaming-section-heading">
            <div>
              <h2 id="featured-games-heading">Featured games</h2>
            </div>
          </div>
          <div className="games-grid">
            {featuredGames.map((game) => (
              <article key={game.name} className="game-card">
                {game.image ? (
                  <img src={asset(game.image)} alt="" className="game-image" loading="lazy" />
                ) : (
                  <div className="game-art-placeholder is-empty" aria-hidden="true" />
                )}
                <h3>{game.name}</h3>
                <p className="game-playtime">{game.playtime} hrs</p>
              </article>
            ))}
          </div>
        </section>

        <section className="gaming-panel recent-activity" aria-labelledby="recent-activity-heading">
          <div className="gaming-section-heading">
            <div>
              <p className="gaming-eyebrow">8 hours in the last two weeks</p>
              <h2 id="recent-activity-heading">Recent activity</h2>
            </div>
          </div>
          <div className="activity-list">
            {recentActivity.map((game) => (
              <article key={game.name} className="activity-card">
                <div className="activity-game-heading">
                  <div className="activity-game-mark" aria-hidden="true">{game.name.slice(0, 2).toUpperCase()}</div>
                  <div className="activity-game-title">
                    <h3>{game.name}</h3>
                    <p>Last played {game.lastPlayed}</p>
                  </div>
                  <span className="activity-playtime">{game.playtime}<span>on record</span></span>
                </div>
                {game.achievements && (
                  <div className="game-achievements">
                    <div className="achievement-count">
                      <span>{game.achievements.unlocked} / {game.achievements.total} achievements</span>
                      {game.achievements.rare !== undefined && <span>{game.achievements.rare} rare</span>}
                    </div>
                    <div
                      className="achievement-progress"
                      role="progressbar"
                      aria-label={`${game.name} achievements unlocked`}
                      aria-valuemin={0}
                      aria-valuemax={game.achievements.total}
                      aria-valuenow={game.achievements.unlocked}
                    >
                      <span style={{ width: `${(game.achievements.unlocked / game.achievements.total) * 100}%` }} />
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
          <a className="steam-activity-link" href={`${steamProfileUrl}games/?tab=recent`} target="_blank" rel="noopener noreferrer">
            See all recent Steam activity <span aria-hidden="true">↗</span>
          </a>
        </section>

        <section className="gaming-panel competitive-section" aria-labelledby="competitive-heading">
          <div className="gaming-section-heading">
            <div>
              <p className="gaming-eyebrow">Competitive highlights</p>
              <h2 id="competitive-heading">Ranks & milestones</h2>
            </div>
            <span className="gaming-snapshot-note">Personal highlights</span>
          </div>
          <div className="achievements-grid">
            {competitiveHighlights.map((achievement) => (
              <article key={achievement.game} className="achievement-card">
                {achievement.image ? (
                  <img
                    src={asset(achievement.image)}
                    alt=""
                    className="achievement-image"
                    loading="lazy"
                  />
                ) : (
                  <div className="achievement-art-placeholder" aria-hidden="true" />
                )}
                <div className="achievement-info">
                  <h3>{achievement.game}</h3>
                  <div className="rank">{achievement.rank}</div>
                  <p>{achievement.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
