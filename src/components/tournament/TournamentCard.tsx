import Link from 'next/link';
import { Tournament, MODE_LABELS, SLOT_CONFIG } from '@/types';
import CountdownTimer from '@/components/ui/CountdownTimer';
import styles from './TournamentCard.module.css';

interface Props {
  tournament: Tournament;
  style?: React.CSSProperties;
}

const STATUS_CLASSES: Record<string, string> = {
  open:      'badge-open',
  full:      'badge-full',
  ongoing:   'badge-live',
  completed: 'badge-done',
  cancelled: 'badge-done',
  draft:     'badge-done',
};

const STATUS_LABELS: Record<string, string> = {
  open:      'Open',
  full:      'Full',
  ongoing:   '🔴 Live',
  completed: 'Ended',
  cancelled: 'Cancelled',
  draft:     'Draft',
};

export default function TournamentCard({ tournament, style }: Props) {
  const config = SLOT_CONFIG[tournament.mode];
  const remaining = config.total - (tournament.registered_count ?? 0);
  const fillPercent = ((tournament.registered_count ?? 0) / config.total) * 100;

  const gradients: Record<string, string> = {
    solo_br:  'linear-gradient(135deg, #1a1228 0%, #0d0d1f 100%)',
    duo_br:   'linear-gradient(135deg, #0d1a1a 0%, #071414 100%)',
    squad_br: 'linear-gradient(135deg, #1a100d 0%, #12080a 100%)',
    cs_4v4:   'linear-gradient(135deg, #0d1228 0%, #070d1a 100%)',
  };

  return (
    <Link href={`/tournaments/${tournament.id}`} className={styles.card} style={style}>
      {/* Banner */}
      <div className={styles.banner} style={{ background: gradients[tournament.mode] }}>
        <div className={styles.bannerPattern} />
        <div className={styles.bannerContent}>
          <span className={`badge ${STATUS_CLASSES[tournament.status]}`}>
            {STATUS_LABELS[tournament.status]}
          </span>
          <span className={`badge badge-solo`} style={{ marginLeft: 'auto' }}>
            {MODE_LABELS[tournament.mode]}
          </span>
        </div>
        <div className={styles.prizeLabel}>
          <span className={styles.prizeCurrency}>₹</span>
          <span className={styles.prizeAmount}>{tournament.prize_pool.toLocaleString()}</span>
          <span className={styles.prizeText}>Prize Pool</span>
        </div>
      </div>

      {/* Info */}
      <div className={styles.body}>
        <h3 className={styles.title}>{tournament.title}</h3>
        <p className={styles.organizer}>by {tournament.organizer_name}</p>

        {/* Slot progress */}
        <div className={styles.slots}>
          <div className={styles.slotRow}>
            <span className={styles.slotLabel}>Slots</span>
            <span className={styles.slotCount}>
              <span style={{ color: remaining > 0 ? 'var(--clr-green)' : 'var(--clr-red)' }}>
                {remaining}
              </span>
              <span style={{ color: 'var(--clr-text-muted)' }}> / {config.total} remaining</span>
            </span>
          </div>
          <div className="progress-bar">
            <div className="progress-bar-inner" style={{ width: `${fillPercent}%` }} />
          </div>
        </div>

        {/* Meta */}
        <div className={styles.meta}>
          {tournament.status === 'open' && (
            <CountdownTimer targetDate={tournament.start_time} compact />
          )}
          {tournament.status === 'ongoing' && (
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--clr-orange)', fontSize: '0.85rem', fontFamily: 'var(--font-display)', fontWeight: 600 }}>
              <span className="live-dot" /> In Progress
            </span>
          )}
          <span className={styles.entryFee}>
            {tournament.entry_fee === 0 ? (
              <span style={{ color: 'var(--clr-green)', fontWeight: 600 }}>FREE</span>
            ) : (
              <span>Entry: ₹{tournament.entry_fee}</span>
            )}
          </span>
        </div>
      </div>
    </Link>
  );
}
