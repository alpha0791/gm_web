'use client';

import { useState, useCallback } from 'react';
import { SLOT_CONFIG, TournamentMode } from '@/types';
import styles from './SlotGrid.module.css';

interface SlotGridProps {
  mode: TournamentMode;
  takenSlots: number[];           // slot numbers already taken
  mySlot?: number | null;         // slot number the current user holds
  onSelect?: (slot: number) => void;
  readOnly?: boolean;
}

export default function SlotGrid({ mode, takenSlots, mySlot, onSelect, readOnly = false }: SlotGridProps) {
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [newlyTaken, setNewlyTaken] = useState<number[]>([]); // animated slots

  const config = SLOT_CONFIG[mode];
  const takenSet = new Set(takenSlots);

  const handleClick = useCallback((slotNum: number) => {
    if (readOnly) return;
    if (takenSet.has(slotNum) || mySlot === slotNum) return;
    if (selectedSlot === slotNum) {
      setSelectedSlot(null);
    } else {
      setSelectedSlot(slotNum);
      onSelect?.(slotNum);
    }
  }, [readOnly, takenSet, mySlot, selectedSlot, onSelect]);

  const getSlotState = (slotNum: number) => {
    if (mySlot === slotNum) return 'mine';
    if (takenSet.has(slotNum)) return 'taken';
    if (selectedSlot === slotNum) return 'selected';
    return 'available';
  };

  const available = config.total - takenSlots.length;

  const gridStyle = {
    gridTemplateColumns: `repeat(${config.gridCols}, 1fr)`,
  };

  return (
    <div className={styles.wrapper}>
      {/* Legend + Stats */}
      <div className={styles.header}>
        <div className={styles.stats}>
          <span className={styles.statItem}>
            <span className={`${styles.dot} ${styles.dotAvailable}`} />
            <span>{available} Available</span>
          </span>
          <span className={styles.statItem}>
            <span className={`${styles.dot} ${styles.dotTaken}`} />
            <span>{takenSlots.length} Taken</span>
          </span>
          {mySlot && (
            <span className={styles.statItem}>
              <span className={`${styles.dot} ${styles.dotMine}`} />
              <span>Your slot: #{mySlot}</span>
            </span>
          )}
        </div>
        <div className={styles.mode}>{config.label} — {config.total} Slots</div>
      </div>

      {/* Slot Grid */}
      <div className={styles.grid} style={gridStyle}>
        {Array.from({ length: config.total }, (_, i) => {
          const slotNum = i + 1;
          const state = getSlotState(slotNum);
          const isAnimating = newlyTaken.includes(slotNum);

          return (
            <button
              key={slotNum}
              id={`slot-${slotNum}`}
              className={`
                ${styles.slot}
                ${styles[`slot-${state}`]}
                ${isAnimating ? styles.slotAnimating : ''}
                ${!readOnly && state === 'available' ? styles.slotClickable : ''}
              `}
              onClick={() => handleClick(slotNum)}
              disabled={readOnly || state === 'taken' || state === 'mine'}
              aria-label={`Slot ${slotNum} — ${state}`}
              title={`Slot #${String(slotNum).padStart(2, '0')} — ${state}`}
            >
              <span className={styles.slotNum}>{String(slotNum).padStart(2, '0')}</span>
              {state === 'taken' && <span className={styles.slotIcon}>✕</span>}
              {state === 'mine' && <span className={styles.slotIcon}>★</span>}
              {state === 'selected' && <span className={styles.slotIcon}>✓</span>}
            </button>
          );
        })}
      </div>

      {/* Selected info + Register CTA */}
      {!readOnly && selectedSlot && (
        <div className={styles.footer}>
          <div className={styles.selectedInfo}>
            <span className={styles.selectedLabel}>Selected</span>
            <span className={styles.selectedSlot}>Slot #{String(selectedSlot).padStart(2, '0')}</span>
          </div>
          <button
            id="register-slot-btn"
            className={`btn btn-primary ${styles.registerBtn}`}
            onClick={() => {/* Registration handled by parent */}}
          >
            Register Slot #{selectedSlot}
          </button>
        </div>
      )}

      {!readOnly && !selectedSlot && available > 0 && (
        <p className={styles.hint}>Click any available slot to select it</p>
      )}

      {available === 0 && (
        <div className={styles.fullBanner}>
          <span>🔒 Tournament is Full</span>
        </div>
      )}
    </div>
  );
}
