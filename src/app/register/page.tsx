import type { Metadata } from 'next';
import Link from 'next/link';
import styles from '../login/page.module.css'; // reuse auth card styles

export const metadata: Metadata = {
  title: 'Create Account',
  description: 'Join DROPZONE and start competing in Free Fire tournaments.',
};

export default function RegisterPage() {
  return (
    <div className={styles.page}>
      <div className={styles.bg} />
      <div className={styles.card} style={{ maxWidth: 460 }}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>⬡</span>
          <span>DROP<span className={styles.accent}>ZONE</span></span>
        </Link>
        <h1 className={styles.title}>Create Account</h1>
        <p className={styles.subtitle}>Join DROPZONE and start competing for free</p>

        <form className={styles.form} id="register-form">
          <div className={styles.field}>
            <label htmlFor="reg-username" className={styles.label}>Username</label>
            <input id="reg-username" type="text" className="input" placeholder="ShadowKing" />
          </div>
          <div className={styles.field}>
            <label htmlFor="reg-email" className={styles.label}>Email Address</label>
            <input id="reg-email" type="email" className="input" placeholder="your@email.com" />
          </div>
          <div className={styles.field}>
            <label htmlFor="reg-ff-uid" className={styles.label}>
              Free Fire UID <span style={{ color: 'var(--clr-text-muted)', fontWeight: 400 }}>(Found in your FF profile)</span>
            </label>
            <input id="reg-ff-uid" type="text" className="input" placeholder="e.g. 1234567890" />
          </div>
          <div className={styles.field}>
            <label htmlFor="reg-password" className={styles.label}>Password</label>
            <input id="reg-password" type="password" className="input" placeholder="Min. 8 characters" />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 4 }} id="register-submit-btn">
            Create My Account
          </button>
        </form>

        <p className={styles.switchLink}>
          Already have an account? <Link href="/login" id="register-to-login-link">Login here</Link>
        </p>
      </div>
    </div>
  );
}
