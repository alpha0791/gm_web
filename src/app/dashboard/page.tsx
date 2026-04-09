import type { Metadata } from 'next';
import Link from 'next/link';
import { MOCK_TOURNAMENTS } from '@/types';
import TournamentCard from '@/components/tournament/TournamentCard';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Your DROPZONE player dashboard.',
};

export default function DashboardPage() {
  const myTournaments = MOCK_TOURNAMENTS.slice(0, 2);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className="container">
          <div className={styles.headerInner}>
            <div className={styles.welcomeBlock}>
              <div className={styles.avatar}>S</div>
              <div>
                <p className={styles.welcomeLabel}>Welcome back,</p>
                <h1 className={styles.welcomeName}>ShadowKing</h1>
                <span className={styles.uidBadge}>FF UID: 1234567890</span>
              </div>
            </div>
            <div className={styles.headerActions}>
              <Link href="/organizer/new" className="btn btn-secondary btn-sm" id="create-tournament-btn">
                + Host Tournament
              </Link>
              <Link href="/tournaments" className="btn btn-primary btn-sm" id="browse-btn">
                Browse Tournaments
              </Link>
            </div>
          </div>

          <div className={styles.statsRow}>
            {[
              { label: 'Tournaments Played', value: '14', icon: '🎮' },
              { label: 'Tournaments Won', value: '3', icon: '🏆' },
              { label: 'Total Kills', value: '248', icon: '💀' },
              { label: 'Total Earnings', value: '₹4,200', icon: '💰' },
            ].map(s => (
              <div key={s.label} className={styles.statCard}>
                <span className={styles.statIcon}>{s.icon}</span>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        {/* My Tournaments */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>My Registrations</h2>
            <Link href="/dashboard/tournaments" className="btn btn-ghost btn-sm">View All</Link>
          </div>
          {myTournaments.length > 0 ? (
            <div className={styles.tournamentsGrid}>
              {myTournaments.map(t => (
                <TournamentCard key={t.id} tournament={t} />
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <span>🎯</span>
              <p>You haven&apos;t joined any tournaments yet.</p>
              <Link href="/tournaments" className="btn btn-primary btn-sm">Find Tournaments</Link>
            </div>
          )}
        </section>

        {/* Quick Links */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Quick Links</h2>
          <div className={styles.quickLinks}>
            {[
              { href: '/dashboard/profile', icon: '👤', label: 'Edit Profile', desc: 'Update avatar, username, FF UID' },
              { href: '/tournaments', icon: '🏆', label: 'Browse Tournaments', desc: 'Find open slots to register' },
              { href: '/organizer/new', icon: '➕', label: 'Host Tournament', desc: 'Create your own tournament' },
              { href: '/leaderboard', icon: '📊', label: 'Leaderboard', desc: 'See where you rank globally' },
            ].map(q => (
              <Link key={q.href} href={q.href} className={styles.quickLink} id={`ql-${q.label.toLowerCase().replace(/\s/g, '-')}`}>
                <span className={styles.quickLinkIcon}>{q.icon}</span>
                <div>
                  <div className={styles.quickLinkLabel}>{q.label}</div>
                  <div className={styles.quickLinkDesc}>{q.desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
