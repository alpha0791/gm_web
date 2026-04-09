import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoIcon}>⬡</span>
            <span>DROP<span className={styles.accent}>ZONE</span></span>
          </Link>
          <p className={styles.tagline}>India&apos;s premier Free Fire tournament platform. Pick your slot. Conquer the zone.</p>
          <div className={styles.socials}>
            <a href="#" className={styles.social} aria-label="Discord" id="footer-discord">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.03.053a19.9 19.9 0 0 0 5.993 3.03.074.074 0 0 0 .08-.026 14.09 14.09 0 0 0 1.226-1.994.072.072 0 0 0-.041-.101 13.1 13.1 0 0 1-1.872-.892.072.072 0 0 1-.007-.12c.126-.094.252-.192.372-.292a.072.072 0 0 1 .075-.01c3.928 1.793 8.18 1.793 12.062 0a.072.072 0 0 1 .076.009c.12.1.246.198.373.292a.072.072 0 0 1-.006.121 12.298 12.298 0 0 1-1.873.892.072.072 0 0 0-.041.1c.36.698.772 1.362 1.225 1.993a.074.074 0 0 0 .08.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.67-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
            </a>
            <a href="#" className={styles.social} aria-label="Instagram" id="footer-instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="2" fill="none"/><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" fill="none"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
            </a>
            <a href="#" className={styles.social} aria-label="YouTube" id="footer-youtube">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
          </div>
        </div>

        <div className={styles.links}>
          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Platform</h4>
            <Link href="/tournaments">Tournaments</Link>
            <Link href="/leaderboard">Leaderboard</Link>
            <Link href="/news">News</Link>
          </div>
          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Account</h4>
            <Link href="/register">Register</Link>
            <Link href="/login">Login</Link>
            <Link href="/dashboard">Dashboard</Link>
          </div>
          <div className={styles.linkGroup}>
            <h4 className={styles.groupTitle}>Organizer</h4>
            <Link href="/organizer/new">Host a Tournament</Link>
            <Link href="/organizer">My Tournaments</Link>
          </div>
        </div>
      </div>

      <div className={`${styles.bottom} container`}>
        <p>© {new Date().getFullYear()} DROPZONE. All rights reserved.</p>
        <p>Not affiliated with Garena Free Fire.</p>
      </div>
    </footer>
  );
}
