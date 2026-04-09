'use client';

import { useEffect, useState } from 'react';
import styles from './CountdownTimer.module.css';

interface CountdownTimerProps {
  targetDate: string;
  label?: string;
  compact?: boolean;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(targetDate: string): TimeLeft {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownTimer({ targetDate, label = 'Starts in', compact = false }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft(targetDate));
  const [tick, setTick] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(targetDate));
      setTick(t => !t);
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const isExpired = Object.values(timeLeft).every(v => v === 0);
  if (isExpired) {
    return <span className={styles.expired}>Started</span>;
  }

  if (compact) {
    return (
      <span className={styles.compact}>
        <span className={styles.liveDot} />
        {timeLeft.days > 0
          ? `${timeLeft.days}d ${timeLeft.hours}h`
          : `${String(timeLeft.hours).padStart(2, '0')}:${String(timeLeft.minutes).padStart(2, '0')}:${String(timeLeft.seconds).padStart(2, '0')}`
        }
      </span>
    );
  }

  return (
    <div className={styles.wrapper}>
      {label && <span className={styles.label}>{label}</span>}
      <div className={styles.units}>
        {timeLeft.days > 0 && (
          <div className={`${styles.unit} ${tick ? styles.tick : ''}`}>
            <span className={styles.value}>{String(timeLeft.days).padStart(2, '0')}</span>
            <span className={styles.unitLabel}>Days</span>
          </div>
        )}
        <div className={`${styles.unit} ${tick ? styles.tick : ''}`}>
          <span className={styles.value}>{String(timeLeft.hours).padStart(2, '0')}</span>
          <span className={styles.unitLabel}>Hours</span>
        </div>
        <div className={styles.sep}>:</div>
        <div className={`${styles.unit} ${tick ? styles.tick : ''}`}>
          <span className={styles.value}>{String(timeLeft.minutes).padStart(2, '0')}</span>
          <span className={styles.unitLabel}>Mins</span>
        </div>
        <div className={styles.sep}>:</div>
        <div className={`${styles.unit} ${tick ? styles.tick : ''}`}>
          <span className={styles.value}>{String(timeLeft.seconds).padStart(2, '0')}</span>
          <span className={styles.unitLabel}>Secs</span>
        </div>
      </div>
    </div>
  );
}
