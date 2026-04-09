import Link from 'next/link';
import { MOCK_TOURNAMENTS } from '@/types';
import TournamentCard from '@/components/tournament/TournamentCard';
import styles from './page.module.css';

export default function HomePage() {
  const featured = MOCK_TOURNAMENTS.filter(t => t.status === 'open' || t.status === 'ongoing').slice(0, 3);
  const liveNow = MOCK_TOURNAMENTS.filter(t => t.status === 'ongoing');

  const stats = [
    { label: 'Players Registered', value: '12,400+', icon: '👥' },
    { label: 'Tournaments Hosted', value: '840+', icon: '🏆' },
    { label: 'Prize Distributed', value: '₹2.4L+', icon: '💰' },
    { label: 'Active Today', value: '6 Live', icon: '🔴' },
  ];

  return (
    <>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.heroBgGlow1} />
          <div className={styles.heroBgGlow2} />
          <div className={styles.heroBgGrid} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroLabel}>
            <span className={styles.liveDot} /> Free Fire Tournament Platform
          </div>
          <h1 className={styles.heroTitle}>
            Pick Your Slot.<br />
            <span className="text-gradient">Conquer the Zone.</span>
          </h1>
          <p className={styles.heroDesc}>
            India&apos;s premier Free Fire tournament platform. Browse live tournaments, claim your room slot, and compete for real prizes — all in one place.
          </p>
          <div className={styles.heroCta}>
            <Link href="/tournaments" className="btn btn-primary btn-lg" id="hero-browse-btn">
              Browse Tournaments
            </Link>
            <Link href="/register" className="btn btn-secondary btn-lg" id="hero-register-btn">
              Create Account
            </Link>
          </div>

          {/* Quick stats strip */}
          <div className={styles.heroStats}>
            {stats.map((stat) => (
              <div key={stat.label} className={styles.heroStat}>
                <span className={styles.heroStatIcon}>{stat.icon}</span>
                <span className={styles.heroStatValue}>{stat.value}</span>
                <span className={styles.heroStatLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Live Now ── */}
      {liveNow.length > 0 && (
        <section className={styles.liveSection}>
          <div className="container">
            <div className={styles.liveBanner}>
              <div className={styles.liveBannerLeft}>
                <span className="live-dot" />
                <span className={styles.liveBannerTitle}>LIVE NOW</span>
                <span className={styles.liveBannerCount}>{liveNow.length} tournament{liveNow.length > 1 ? 's' : ''} in progress</span>
              </div>
              <Link href="/tournaments?status=ongoing" className="btn btn-ghost btn-sm">View All</Link>
            </div>
          </div>
        </section>
      )}

      {/* ── How It Works ── */}
      <section className={styles.howSection}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p className="section-label" style={{ justifyContent: 'center' }}>How It Works</p>
            <h2>Three Steps to the Win</h2>
          </div>
          <div className={styles.steps}>
            {[
              { step: '01', icon: '🔍', title: 'Find a Tournament', desc: 'Browse all open solo, duo, squad, and clash squad tournaments.' },
              { step: '02', icon: '🎯', title: 'Claim Your Slot', desc: 'Pick your room number from the slot grid. One click, one slot, yours.' },
              { step: '03', icon: '🏆', title: 'Play & Win', desc: 'Get your room ID before match time. Play, dominate, and collect prizes.' },
            ].map((item) => (
              <div key={item.step} className={styles.step}>
                <div className={styles.stepNum}>{item.step}</div>
                <div className={styles.stepIcon}>{item.icon}</div>
                <h3 className={styles.stepTitle}>{item.title}</h3>
                <p className={styles.stepDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Tournaments ── */}
      <section className={styles.featuredSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <p className="section-label">Featured</p>
              <h2>Active Tournaments</h2>
            </div>
            <Link href="/tournaments" className="btn btn-secondary btn-sm" id="view-all-tournaments-btn">
              View All
            </Link>
          </div>

          <div className={styles.tournamentsGrid}>
            {featured.map((t, i) => (
              <TournamentCard
                key={t.id}
                tournament={t}
                style={{ animationDelay: `${i * 0.08}s` }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Modes ── */}
      <section className={styles.modesSection}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p className="section-label" style={{ justifyContent: 'center' }}>Game Modes</p>
            <h2>Every Format, One Platform</h2>
          </div>
          <div className={styles.modes}>
            {[
              { mode: 'Solo BR', slots: 48, icon: '👤', color: '#4FC3F7', desc: 'Every player for themselves. 48 solo slots per room.' },
              { mode: 'Duo BR', slots: 24, icon: '👥', color: '#00E676', desc: '24 duo team slots. Partner up and outlast the rest.' },
              { mode: 'Squad BR', slots: 12, icon: '🎮', color: '#FFD700', desc: '12 squad slots. Coordinate your 4-player squad.' },
              { mode: '4v4 CS', slots: 8, icon: '⚔️', color: '#FF5722', desc: '8 player slots. Intense closed-quarters Clash Squad.' },
            ].map((m) => (
              <div key={m.mode} className={styles.modeCard} style={{ '--mode-color': m.color } as React.CSSProperties}>
                <div className={styles.modeIcon}>{m.icon}</div>
                <h3 className={styles.modeTitle}>{m.mode}</h3>
                <p className={styles.modeSlots}>{m.slots} Slots</p>
                <p className={styles.modeDesc}>{m.desc}</p>
                <Link href={`/tournaments?mode=${m.mode.toLowerCase().replace(' ', '_')}`} className={styles.modeLink}>
                  Browse →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaBanner}>
            <div className={styles.ctaBannerGlow} />
            <div className={styles.ctaContent}>
              <h2 className={styles.ctaTitle}>Ready to Drop In?</h2>
              <p className={styles.ctaDesc}>Create your free account, link your Free Fire UID, and start competing today.</p>
              <div className={styles.ctaButtons}>
                <Link href="/register" className="btn btn-primary btn-lg" id="cta-register-btn">
                  Join for Free
                </Link>
                <Link href="/tournaments" className="btn btn-secondary btn-lg" id="cta-tournaments-btn">
                  Browse Tournaments
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
