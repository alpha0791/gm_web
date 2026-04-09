import { notFound } from 'next/navigation';
import { MOCK_TOURNAMENTS, MOCK_TAKEN_SLOTS, SLOT_CONFIG, MODE_LABELS } from '@/types';
import CountdownTimer from '@/components/ui/CountdownTimer';
import SlotGrid from '@/components/tournament/SlotGrid';
import type { Metadata } from 'next';
import styles from './page.module.css';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const tournament = MOCK_TOURNAMENTS.find(t => t.id === id);
  if (!tournament) return { title: 'Tournament Not Found' };
  return {
    title: tournament.title,
    description: `Join "${tournament.title}" — ${SLOT_CONFIG[tournament.mode].label} · ${tournament.total_slots} slots · ₹${tournament.prize_pool} prize pool`,
  };
}

const STATUS_COLORS: Record<string, string> = {
  open:      'badge-open',
  full:      'badge-full',
  ongoing:   'badge-live',
  completed: 'badge-done',
  cancelled: 'badge-done',
};

const STATUS_LABELS: Record<string, string> = {
  open:      'Open for Registration',
  full:      'All Slots Full',
  ongoing:   '🔴 Live Now',
  completed: 'Tournament Ended',
  cancelled: 'Cancelled',
};

export default async function TournamentDetailPage({ params }: Props) {
  const { id } = await params;
  const tournament = MOCK_TOURNAMENTS.find(t => t.id === id);
  if (!tournament) notFound();

  const config = SLOT_CONFIG[tournament.mode];
  const takenSlots = MOCK_TAKEN_SLOTS[id] ?? [];
  const remaining = config.total - takenSlots.length;
  const fillPercent = (takenSlots.length / config.total) * 100;

  const prizeEntries = Object.entries(tournament.prize_breakdown);
  const PLACE_ICONS = ['🥇', '🥈', '🥉'];

  return (
    <div className={styles.page}>
      {/* Banner Header */}
      <div className={styles.banner}>
        <div className={styles.bannerBg} />
        <div className={`container ${styles.bannerContent}`}>
          <div className={styles.bannerMeta}>
            <span className={`badge ${STATUS_COLORS[tournament.status]}`}>
              {STATUS_LABELS[tournament.status]}
            </span>
            <span className="badge badge-solo">{MODE_LABELS[tournament.mode]}</span>
            <span className="badge badge-done">by {tournament.organizer_name}</span>
          </div>
          <h1 className={styles.bannerTitle}>{tournament.title}</h1>

          {/* Big stats row */}
          <div className={styles.bannerStats}>
            <div className={styles.bannerStat}>
              <span className={styles.bsValue}>₹{tournament.prize_pool.toLocaleString()}</span>
              <span className={styles.bsLabel}>Prize Pool</span>
            </div>
            <div className={styles.bsDivider} />
            <div className={styles.bannerStat}>
              <span className={styles.bsValue}>{remaining}/{config.total}</span>
              <span className={styles.bsLabel}>Slots Left</span>
            </div>
            <div className={styles.bsDivider} />
            <div className={styles.bannerStat}>
              <span className={styles.bsValue}>{tournament.entry_fee === 0 ? 'FREE' : `₹${tournament.entry_fee}`}</span>
              <span className={styles.bsLabel}>Entry Fee</span>
            </div>
            <div className={styles.bsDivider} />
            <div className={styles.bannerStat}>
              {tournament.status === 'open' ? (
                <CountdownTimer targetDate={tournament.start_time} compact />
              ) : (
                <span className={styles.bsValue} style={{ fontSize: '1rem' }}>
                  {tournament.status === 'ongoing' ? '🔴 Live' : 'Ended'}
                </span>
              )}
              <span className={styles.bsLabel}>
                {tournament.status === 'open' ? 'Starts In' : 'Status'}
              </span>
            </div>
          </div>

          {/* Slot progress bar */}
          <div className={styles.slotProgress}>
            <div className="progress-bar" style={{ flex: 1 }}>
              <div className="progress-bar-inner" style={{ width: `${fillPercent}%` }} />
            </div>
            <span className={styles.slotProgressText}>
              {takenSlots.length} / {config.total} slots filled
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={`container ${styles.main}`}>
        {/* LEFT: Slot Grid */}
        <div className={styles.left}>
          <div className={styles.slotSection}>
            <h2 className={styles.slotTitle}>
              {tournament.status === 'open' ? '🎯 Pick Your Slot' : 'Room Slots'}
            </h2>
            {tournament.status === 'open' && (
              <p className={styles.slotHint}>
                Select an available slot to register. Each number represents your position in the game room.
              </p>
            )}
            <SlotGrid
              mode={tournament.mode}
              takenSlots={takenSlots}
              mySlot={null}
              readOnly={tournament.status !== 'open'}
            />
          </div>
        </div>

        {/* RIGHT: Info Panel */}
        <div className={styles.right}>
          {/* Countdown */}
          {tournament.status === 'open' && (
            <div className={`card ${styles.infoCard}`}>
              <h3 className={styles.infoCardTitle}>⏳ Tournament Starts</h3>
              <CountdownTimer targetDate={tournament.start_time} />
              <div className={styles.dateRow}>
                <span className={styles.dateLabel}>Date & Time</span>
                <span className={styles.dateValue}>
                  {new Date(tournament.start_time).toLocaleString('en-IN', {
                    day: 'numeric', month: 'short', year: 'numeric',
                    hour: '2-digit', minute: '2-digit',
                  })}
                </span>
              </div>
              <div className={styles.dateRow}>
                <span className={styles.dateLabel}>Registration closes</span>
                <span className={styles.dateValue}>
                  {new Date(tournament.registration_deadline).toLocaleString('en-IN', {
                    day: 'numeric', month: 'short',
                    hour: '2-digit', minute: '2-digit',
                  })}
                </span>
              </div>
            </div>
          )}

          {/* Prize Breakdown */}
          <div className={`card ${styles.infoCard}`}>
            <h3 className={styles.infoCardTitle}>🏆 Prize Breakdown</h3>
            <div className={styles.prizeList}>
              {prizeEntries.map(([place, amount], i) => (
                <div key={place} className={styles.prizeRow}>
                  <div className={styles.prizePlace}>
                    <span className={styles.prizePlaceIcon}>{PLACE_ICONS[i] ?? '🎖️'}</span>
                    <span className={styles.prizePlaceLabel}>{place}</span>
                  </div>
                  <span className={styles.prizeAmount}>₹{amount.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Rules */}
          <div className={`card ${styles.infoCard}`}>
            <h3 className={styles.infoCardTitle}>📋 Rules</h3>
            <p className={styles.rulesText}>{tournament.rules}</p>
          </div>

          {/* Login to register CTA */}
          {tournament.status === 'open' && (
            <div className={`card ${styles.ctaCard}`}>
              <p className={styles.ctaText}>
                <strong>Login required</strong> to register your slot.
              </p>
              <a href="/login" className="btn btn-primary" style={{ width: '100%' }} id="login-to-register-btn">
                Login & Register
              </a>
              <a href="/register" className="btn btn-secondary" style={{ width: '100%' }} id="signup-to-register-btn">
                Create Account
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
