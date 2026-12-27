'use client';

import React from 'react';
import { CheckCircle2, AlertTriangle, Info, XCircle } from 'lucide-react';
import { cx } from '@/lib/cx';
import shared from '@/styles/shared.module.css';
import styles from './ResultChecker.module.css';
import BowlIllustration from './BowlIllustration';

export default function ResultChecker({ selectedIds, safetyWarnings, coreChecks, doubleEvaluations }) {
  return (
    <section className={shared.card}>
      <div className={cx(shared.cardHeading, shared.cardHeadingSpacedLg)}>
        <div className={shared.stepBadge}>3</div>
        <h2 className={shared.cardTitle}>Hasil Pemeriksaan Menu</h2>
      </div>
      <p className={styles.intro}>Centang hijau berarti kelompok gizi itu sudah ada di menu. Perhatikan juga peringatan dan catatan di bawahnya.</p>

      {safetyWarnings.length > 0 && (
        <div className={styles.alertDanger}>
          <XCircle className={styles.alertDangerIcon} />
          <div>
            <div className={styles.alertDangerTitle}>Peringatan Bahan Berisiko</div>
            <ul className={styles.alertDangerList}>
              {safetyWarnings.map((w, i) => <li key={i}>{w}</li>)}
            </ul>
          </div>
        </div>
      )}

      <div className={styles.checkGrid}>
        {coreChecks.map((check) => (
          <div key={check.key} className={cx(styles.checkCard, check.ok && styles.isOk)}>
            {check.ok ? (
              <CheckCircle2 className={styles.checkCardIcon} />
            ) : (
              <AlertTriangle className={styles.checkCardIcon} />
            )}
            <span className={styles.checkCardLabel}>{check.label}</span>
          </div>
        ))}
      </div>

      {doubleEvaluations.length > 0 && (
        <div className={styles.evalList}>
          <div className={styles.evalListTitle}>Evaluasi Kombinasi:</div>
          {doubleEvaluations.map((ev, idx) => (
            <div
              key={idx}
              className={cx(styles.evalCard, ev.status === 'good' ? styles.evalCardGood : styles.evalCardCaution)}
            >
              <div className={styles.evalCardIcon}>
                {ev.status === 'good' ? <CheckCircle2 /> : <Info />}
              </div>
              <div>
                <div className={styles.evalCardTitle}>{ev.title}</div>
                <p className={styles.evalCardText}>{ev.text}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedIds.length === 0 && (
        <div className={styles.emptyState}>
          <BowlIllustration className={styles.emptyArt} />
          <p className={styles.emptyStateText}>Pilih bahan pada Langkah 2 untuk melihat hasil pemeriksaan.</p>
        </div>
      )}
    </section>
  );
}
