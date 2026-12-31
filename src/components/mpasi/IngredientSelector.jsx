'use client';

import React, { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { CATEGORY_META } from '@/data/ingredients';
import { cx } from '@/lib/cx';
import styles from './IngredientSelector.module.css';

export default function IngredientSelector({
  selectedIds, toggleItem, selectedItems,
  allItems, selectedAge
}) {
  const categories = Object.keys(CATEGORY_META);
  const [activeCat, setActiveCat] = useState('karbo');
  const items = allItems.filter((i) => i.category === activeCat);

  return (
    <div>
      {selectedIds.length > 0 && (
        <div className={styles.selectedBox}>
          <div className={styles.selectedBoxTitle}>Bahan Terpilih ({selectedIds.length}):</div>
          <div className={styles.selectedBoxList}>
            {selectedItems.map(item => (
              <span key={item.id} className={styles.selectedTag}>
                {item.name}
                <button type="button" onClick={() => toggleItem(item.id)} className={styles.selectedTagRemove}>
                  <X />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      <div className={styles.categoryTabs}>
        {categories.map((cat) => {
          const active = activeCat === cat;
          const classes = cx(styles.categoryTab, active && styles.isActive, active && cat === 'larangan' && styles.isDanger);
          return (
            <button key={cat} type="button" onClick={() => setActiveCat(cat)} className={classes}>
              <span
                className={cx(styles.categoryTabDot, active && styles.categoryTabDotWhite)}
                style={active ? undefined : { backgroundColor: CATEGORY_META[cat].hex }}
              />
              {CATEGORY_META[cat].label}
            </button>
          );
        })}
      </div>

      {activeCat === 'larangan' && (
        <div className={styles.riskNote}>
          <AlertTriangle />
          <span>
            {selectedAge === '12-23m'
              ? 'Pada usia 12–23 bulan, hanya bahan yang berisiko tersedak (kacang, anggur, atau permen utuh) yang tetap diperingatkan.'
              : 'Bahan di tab ini tidak disarankan untuk usia bayi yang dipilih. Jika dipilih, peringatannya tampil di Langkah 3.'}
          </span>
        </div>
      )}

      <h3 className={styles.listTitle}>{activeCat === 'larangan' ? CATEGORY_META[activeCat].label : `Bahan ${CATEGORY_META[activeCat].label}`}</h3>

      <div className={styles.ingredientList}>
        {items.map((item) => {
          const selected = selectedIds.includes(item.id);
          const classes = cx(styles.ingredientBtn, selected && styles.isSelected, selected && activeCat === 'larangan' && styles.isDanger);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-pressed={selected}
              className={classes}
              title={item.note || undefined}
            >
              {activeCat === 'larangan' && <AlertTriangle className={styles.chipWarn} />}
              {item.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
