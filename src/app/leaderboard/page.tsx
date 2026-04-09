import type { Metadata } from 'next';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Leaderboard',
  description: 'Top Free Fire players ranked by kills, placements, and tournament wins on DROPZONE.',
};

const MOCK_PLAYERS = Array.from({ length: 20 }, (_, i) => ({
  rank: i + 1,
  username: ['ShadowKing', 'FireStrike', 'Vortexxx', 'BloodMoon', 'GhostWolf', 'NeonBlade', 'IronFang', 'CrystalViper', 'DarkZone', 'ThunderBolt', 'SilverEdge', 'NightReaper', 'StarDust', 'PhoenixRise', 'IceDragon', 'StormBreaker', 'DeathWish', 'SunBlazer', 'WraithKing', 'CrimsonAce'][i],
  ff_uid: `FF${Math.random().toString().slice(2, 12)}`,
  kills: Math.floor(Math.random() * 3000) + 500,
  tournaments_won: Math.floor(Math.random() * 20),
  tournaments_played: Math.floor(Math.random() * 60) + 10,
  points: Math.floor(Math.random() * 15000) + 2000,
})).sort((a, b) => b.points - a.points).map((p, i) => ({ ...p, rank: i + 1 }));

const RANK_COLORS = ['var(--clr-gold)', '#C0C0C0', '#CD7F32'];

export default function LeaderboardPage() {
  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className="container">
          <p className="section-label">Global Rankings</p>
          <h1 className={styles.title}>Leaderboard</h1>
          <p className={styles.subtitle}>Top players ranked by total points across all tournaments</p>
        </div>
      </div>

      <div className="container">
        {/* Top 3 Podium */}
        <div className={styles.podium}>
          {MOCK_PLAYERS.slice(0, 3).map((player, i) => {
            const order = [1, 0, 2][i]; // center #1
            return (
              <div
                key={player.rank}
                className={styles.podiumCard}
                style={{
                  order,
                  transform: player.rank === 1 ? 'scale(1.05)' : 'none',
                  borderColor: RANK_COLORS[i],
                }}
              >
                <div className={styles.podiumRank} style={{ color: RANK_COLORS[i] }}>
                  {['🥇', '🥈', '🥉'][i]}
                </div>
                <div className={styles.podiumAvatar}>
                  {player.username[0].toUpperCase()}
                </div>
                <div className={styles.podiumName}>{player.username}</div>
                <div className={styles.podiumPoints}>
                  {player.points.toLocaleString()} <span>pts</span>
                </div>
                <div className={styles.podiumStats}>
                  <span>🏆 {player.tournaments_won}W</span>
                  <span>💀 {player.kills}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Table */}
        <div className={styles.table}>
          <div className={styles.tableHeader}>
            <span>#</span>
            <span>Player</span>
            <span>Points</span>
            <span>Wins</span>
            <span>Kills</span>
            <span>Played</span>
          </div>
          {MOCK_PLAYERS.slice(3).map((player) => (
            <div key={player.rank} className={styles.tableRow} id={`lb-player-${player.rank}`}>
              <span className={styles.rankNum}>{player.rank}</span>
              <div className={styles.playerCell}>
                <div className={styles.avatar}>{player.username[0]}</div>
                <div>
                  <div className={styles.playerName}>{player.username}</div>
                  <div className={styles.playerUid}>{player.ff_uid}</div>
                </div>
              </div>
              <span className={styles.points}>{player.points.toLocaleString()}</span>
              <span className={styles.wins}>{player.tournaments_won}</span>
              <span className={styles.kills}>{player.kills}</span>
              <span className={styles.played}>{player.tournaments_played}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
