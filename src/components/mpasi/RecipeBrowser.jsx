'use client';

import React, { useMemo, useState } from 'react';
import { MPASI_RECIPES } from '@/data/recipes';
import { cx } from '@/lib/cx';
import styles from './RecipeBrowser.module.css';

// Kriteria pengurutan (nilai gizi per 1 porsi resep)
const SORT_OPTIONS = [
  { key: 'ironMg', label: 'Zat Besi', short: 'Fe', unit: 'mg' },
  { key: 'proteinGram', label: 'Protein', short: 'Protein', unit: 'g' },
  { key: 'fatGram', label: 'Lemak', short: 'Lemak', unit: 'g' },
  { key: 'energyKcal', label: 'Energi', short: 'Energi', unit: 'kkal' },
  { key: 'zincMg', label: 'Zink', short: 'Zn', unit: 'mg' },
  { key: 'carbsGram', label: 'Karbohidrat', short: 'Karbo', unit: 'g' },
];
const CATEGORY_FILTERS = ['Semua', 'Makanan Utama', 'Selingan'];
const META_KEYS = ['energyKcal', 'ironMg', 'proteinGram', 'fatGram'];
const INITIAL_COUNT = 6;

const fmt = (n) => (n || 0).toLocaleString('id-ID', { maximumFractionDigits: 1 });

export default function RecipeBrowser({ selectedAge, activeRecipeId, onPickRecipe }) {
  const [sortKey, setSortKey] = useState('ironMg');
  const [category, setCategory] = useState('Semua');
  const [expanded, setExpanded] = useState(false);

  const sort = SORT_OPTIONS.find((o) => o.key === sortKey);

  const ranked = useMemo(
    () =>
      MPASI_RECIPES
        .filter((r) => r.ageGroups.includes(selectedAge))
        .filter((r) => category === 'Semua' || r.category === category)
        .slice()
        .sort(
          (a, b) =>
            (b.nutritionPerServing[sortKey] || 0) - (a.nutritionPerServing[sortKey] || 0) ||
            a.title.localeCompare(b.title)
        ),
    [selectedAge, category, sortKey]
  );

  const max = ranked.length ? ranked[0].nutritionPerServing[sortKey] || 0 : 0;
  const visible = expanded ? ranked : ranked.slice(0, INITIAL_COUNT);

  return (
    <div>
      <p className={styles.hint}>
        Urutkan resep berdasarkan kandungan gizi per porsi. Memilih resep akan mengganti bahan yang sedang dipilih.
      </p>

      <div className={styles.sortTabs}>
        {SORT_OPTIONS.map((o) => (
          <button
            key={o.key}
            type="button"
            onClick={() => setSortKey(o.key)}
            className={cx(styles.sortTab, sortKey === o.key && styles.isActive)}
          >
            {o.label}
          </button>
        ))}
      </div>

      <div className={styles.filterRow}>
        <div className={styles.filter}>
          {CATEGORY_FILTERS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={cx(styles.filterBtn, category === c && styles.isActive)}
            >
              {c}
            </button>
          ))}
        </div>
        <span className={styles.count}>{ranked.length} resep</span>
      </div>

      {ranked.length === 0 ? (
        <p className={styles.empty}>Belum ada resep untuk kombinasi usia dan kategori ini.</p>
      ) : (
        <ul className={styles.list}>
          {visible.map((recipe, idx) => {
            const n = recipe.nutritionPerServing;
            const value = n[sortKey] || 0;
            const pct = max > 0 ? Math.max(4, (value / max) * 100) : 0;
            const isActive = activeRecipeId === recipe.id;
            const meta = META_KEYS.filter((k) => k !== sortKey)
              .slice(0, 3)
              .map((k) => {
                const o = SORT_OPTIONS.find((x) => x.key === k);
                return o.key === 'energyKcal' ? `${fmt(n[k])} kkal` : `${o.short} ${fmt(n[k])} ${o.unit}`;
              })
              .join(' · ');

            return (
              <li key={recipe.id}>
                <button
                  type="button"
                  onClick={() => onPickRecipe(recipe)}
                  className={cx(styles.item, isActive && styles.isActive)}
                >
                  <span className={cx(styles.rank, idx < 3 && styles.rankTop)}>{idx + 1}</span>
                  <span className={styles.itemMain}>
                    <span className={styles.itemTop}>
                      <span className={styles.itemTitle}>{recipe.title}</span>
                      <span className={styles.itemValue}>
                        {fmt(value)} <span className={styles.itemUnit}>{sort.unit}</span>
                      </span>
                    </span>
                    <span className={styles.itemMeta}>
                      {recipe.category} · {recipe.servings} porsi · {meta}
                    </span>
                    <span className={styles.bar}>
                      <span className={styles.barFill} style={{ width: `${pct}%` }} />
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {ranked.length > INITIAL_COUNT && (
        <button type="button" onClick={() => setExpanded(!expanded)} className={styles.more}>
          {expanded ? 'Tampilkan lebih sedikit' : `Lihat semua (${ranked.length})`}
        </button>
      )}
    </div>
  );
}
