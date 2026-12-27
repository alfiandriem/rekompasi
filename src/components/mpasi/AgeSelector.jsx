'use client';

import React from 'react';
import { AGE_OPTIONS } from '@/data/ingredients';
import { cx } from '@/lib/cx';
import shared from '@/styles/shared.module.css';
import styles from './AgeSelector.module.css';

export default function AgeSelector({ selectedAge, setSelectedAge }) {
  return (
    <section className={shared.card}>
      <div className={cx(shared.cardHeading, shared.cardHeadingSpaced)}>
        <div className={shared.stepBadge}>1</div>
        <h2 className={shared.cardTitle}>Pilih Usia Bayi</h2>
      </div>
      <p className={styles.help}>Usia menentukan resep, tekstur, dan peringatan bahan yang ditampilkan.</p>
      <div className={styles.ageGrid}>
        {AGE_OPTIONS.map((age) => {
          const active = selectedAge === age.id;
          return (
            <button
              key={age.id}
              onClick={() => setSelectedAge(age.id)}
              className={cx(styles.ageOption, active && styles.isActive)}
            >
              <div className={styles.ageOptionTitle}>{age.title}</div>
              <div className={styles.ageOptionSubtitle}>{age.subtitle}</div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
