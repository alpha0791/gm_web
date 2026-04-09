import type { Metadata } from 'next';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Host a Tournament',
  description: 'Create and manage a Free Fire tournament on DROPZONE.',
};

export default function NewTournamentPage() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className="container">
          <p className="section-label">Organizer</p>
          <h1 className={styles.title}>Create a Tournament</h1>
          <p className={styles.subtitle}>Fill in the details below to list your tournament on DROPZONE</p>
        </div>
      </div>

      <div className="container">
        <form className={styles.form} id="create-tournament-form">
          {/* Basic Info */}
          <div className={`card ${styles.section}`}>
            <h2 className={styles.sectionTitle}>📋 Basic Info</h2>
            <div className={styles.fields}>
              <div className={styles.field}>
                <label htmlFor="t-title" className={styles.label}>Tournament Title *</label>
                <input id="t-title" type="text" className="input" placeholder="e.g. DROPZONE Pro Series #1" />
              </div>

              <div className={styles.grid2}>
                <div className={styles.field}>
                  <label htmlFor="t-mode" className={styles.label}>Game Mode *</label>
                  <select id="t-mode" className="input">
                    <option value="solo_br">Solo Battle Royale (48 slots)</option>
                    <option value="duo_br">Duo Battle Royale (24 slots)</option>
                    <option value="squad_br">Squad Battle Royale (12 slots)</option>
                    <option value="cs_4v4">4v4 Clash Squad (8 slots)</option>
                  </select>
                </div>
                <div className={styles.field}>
                  <label htmlFor="t-entry" className={styles.label}>Entry Fee (₹)</label>
                  <input id="t-entry" type="number" className="input" placeholder="0 for free" min="0" />
                </div>
              </div>
            </div>
          </div>

          {/* Schedule */}
          <div className={`card ${styles.section}`}>
            <h2 className={styles.sectionTitle}>📅 Schedule</h2>
            <div className={styles.grid2}>
              <div className={styles.field}>
                <label htmlFor="t-start" className={styles.label}>Tournament Date & Time *</label>
                <input id="t-start" type="datetime-local" className="input" />
              </div>
              <div className={styles.field}>
                <label htmlFor="t-deadline" className={styles.label}>Registration Deadline *</label>
                <input id="t-deadline" type="datetime-local" className="input" />
              </div>
            </div>
          </div>

          {/* Prize Pool */}
          <div className={`card ${styles.section}`}>
            <h2 className={styles.sectionTitle}>🏆 Prize Pool</h2>
            <div className={styles.grid3}>
              <div className={styles.field}>
                <label htmlFor="p-1st" className={styles.label}>🥇 1st Place (₹)</label>
                <input id="p-1st" type="number" className="input" placeholder="0" min="0" />
              </div>
              <div className={styles.field}>
                <label htmlFor="p-2nd" className={styles.label}>🥈 2nd Place (₹)</label>
                <input id="p-2nd" type="number" className="input" placeholder="0" min="0" />
              </div>
              <div className={styles.field}>
                <label htmlFor="p-3rd" className={styles.label}>🥉 3rd Place (₹)</label>
                <input id="p-3rd" type="number" className="input" placeholder="0" min="0" />
              </div>
            </div>
          </div>

          {/* Rules */}
          <div className={`card ${styles.section}`}>
            <h2 className={styles.sectionTitle}>📜 Rules</h2>
            <div className={styles.field}>
              <label htmlFor="t-rules" className={styles.label}>Tournament Rules *</label>
              <textarea
                id="t-rules"
                className={`input ${styles.textarea}`}
                placeholder="Enter tournament rules, game format, scoring system, etc."
                rows={5}
              />
            </div>
          </div>

          {/* Room Details (optional until start) */}
          <div className={`card ${styles.section}`}>
            <h2 className={styles.sectionTitle}>🔐 Room Details <span className={styles.optional}>(optional — add before match)</span></h2>
            <div className={styles.grid2}>
              <div className={styles.field}>
                <label htmlFor="t-room-id" className={styles.label}>Room ID</label>
                <input id="t-room-id" type="text" className="input" placeholder="Free Fire Room ID" />
              </div>
              <div className={styles.field}>
                <label htmlFor="t-room-pass" className={styles.label}>Room Password</label>
                <input id="t-room-pass" type="text" className="input" placeholder="Room password (if any)" />
              </div>
            </div>
            <p className={styles.roomNote}>
              💡 Room details are hidden from players until you set the tournament status to <strong>Ongoing</strong>.
            </p>
          </div>

          {/* Submit */}
          <div className={styles.actions}>
            <button type="button" className="btn btn-secondary" id="save-draft-btn">
              Save as Draft
            </button>
            <button type="submit" className="btn btn-primary btn-lg" id="publish-tournament-btn">
              Publish Tournament
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
