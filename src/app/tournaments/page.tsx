import { MOCK_TOURNAMENTS, MODE_LABELS } from '@/types';
import TournamentCard from '@/components/tournament/TournamentCard';
import type { Metadata } from 'next';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Browse Tournaments',
  description: 'Find and join Free Fire solo, duo, squad, and clash squad tournaments on DROPZONE.',
};

const STATUS_FILTERS = [
  { value: '', label: 'All' },
  { value: 'open', label: 'Open' },
  { value: 'ongoing', label: '🔴 Live' },
  { value: 'completed', label: 'Ended' },
];

const MODE_FILTERS = [
  { value: '', label: 'All Modes' },
  { value: 'solo_br', label: 'Solo BR' },
  { value: 'duo_br', label: 'Duo BR' },
  { value: 'squad_br', label: 'Squad BR' },
  { value: 'cs_4v4', label: '4v4 CS' },
];

// Server Component — filters work via searchParams in real app (Supabase query)
export default async function TournamentsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; mode?: string }>;
}) {
  const params = await searchParams;
  const statusFilter = params.status ?? '';
  const modeFilter = params.mode ?? '';

  const tournaments = MOCK_TOURNAMENTS.filter(t => {
    if (statusFilter && t.status !== statusFilter) return false;
    if (modeFilter && t.mode !== modeFilter) return false;
    return true;
  });

  const openCount = MOCK_TOURNAMENTS.filter(t => t.status === 'open').length;
  const liveCount = MOCK_TOURNAMENTS.filter(t => t.status === 'ongoing').length;

  return (
    <div className={styles.page}>
      {/* Page Header */}
      <div className={styles.header}>
        <div className="container">
          <div className={styles.headerContent}>
            <div>
              <p className="section-label">Platform</p>
              <h1 className={styles.title}>Tournaments</h1>
              <p className={styles.subtitle}>
                {openCount} open · {liveCount} live now
              </p>
            </div>
          </div>

          {/* Filter Bar */}
          <div className={styles.filters}>
            <div className={styles.filterGroup}>
              <span className={styles.filterLabel}>Status</span>
              <div className={styles.filterPills}>
                {STATUS_FILTERS.map(f => (
                  <a
                    key={f.value}
                    href={`/tournaments?status=${f.value}&mode=${modeFilter}`}
                    className={`${styles.pill} ${statusFilter === f.value ? styles.pillActive : ''}`}
                    id={`filter-status-${f.value || 'all'}`}
                  >
                    {f.label}
                  </a>
                ))}
              </div>
            </div>
            <div className={styles.filterGroup}>
              <span className={styles.filterLabel}>Mode</span>
              <div className={styles.filterPills}>
                {MODE_FILTERS.map(f => (
                  <a
                    key={f.value}
                    href={`/tournaments?status=${statusFilter}&mode=${f.value}`}
                    className={`${styles.pill} ${modeFilter === f.value ? styles.pillActive : ''}`}
                    id={`filter-mode-${f.value || 'all'}`}
                  >
                    {f.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="container">
        {tournaments.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>🎯</span>
            <h3>No tournaments found</h3>
            <p>Try adjusting your filters or check back later.</p>
            <a href="/tournaments" className="btn btn-primary btn-sm">Clear Filters</a>
          </div>
        ) : (
          <div className={styles.grid}>
            {tournaments.map((t, i) => (
              <TournamentCard
                key={t.id}
                tournament={t}
                style={{ animationDelay: `${i * 0.06}s` }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
