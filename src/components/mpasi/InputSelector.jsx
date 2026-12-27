'use client';

import React, { useState } from 'react';
import { ArrowDown, Carrot, ChefHat, RotateCcw } from 'lucide-react';
import { cx } from '@/lib/cx';
import shared from '@/styles/shared.module.css';
import styles from './InputSelector.module.css';
import IngredientSelector from './IngredientSelector';
import RecipeBrowser from './RecipeBrowser';

// Langkah 2: pilih bahan ATAU pilih resep (dua tab dalam satu kartu).
export default function InputSelector({
  // bahan
  selectedIds, toggleItem, selectedItems, resetIngredients, allItems, completedCoreCount = 0,
  // resep
  selectedAge, activeRecipe = null, matchedRecipes = [], onPickRecipe,
  scrollToSection
}) {
  const [tab, setTab] = useState('bahan'); // 'bahan' | 'resep'
  const showRecipeJump = Boolean(activeRecipe) || matchedRecipes.length > 0;

  const handleJumpRecipe = () => {
    if (scrollToSection) {
      scrollToSection('section-resep');
    } else {
      document.getElementById('section-resep')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={shared.card}>
      <div className={styles.cardToolbar}>
        <div className={shared.cardHeading}>
          <div className={shared.stepBadge}>2</div>
          <h2 className={shared.cardTitle}>Pilih Bahan atau Resep</h2>
        </div>
        <div className={styles.toolbarActions}>
          {showRecipeJump && (
            <button type="button" onClick={handleJumpRecipe} className={cx(styles.pillBtn, styles.pillBtnEmerald)}>
              <ChefHat />
              Resep
            </button>
          )}
          {selectedIds.length > 0 && (
            <button type="button" onClick={resetIngredients} className={cx(styles.pillBtn, styles.pillBtnRose)}>
              <RotateCcw />
              Reset
            </button>
          )}
        </div>
      </div>

      <div className={styles.tabs} role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'bahan'}
          onClick={() => setTab('bahan')}
          className={cx(styles.tab, tab === 'bahan' && styles.isActive)}
        >
          <Carrot />
          Pilih Bahan
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'resep'}
          onClick={() => setTab('resep')}
          className={cx(styles.tab, tab === 'resep' && styles.isActive)}
        >
          <ChefHat />
          Pilih Resep
        </button>
      </div>

      <div className={styles.status} role="status" aria-live="polite">
        {selectedIds.length === 0 ? (
          <span>
            {tab === 'bahan'
              ? <>Belum ada bahan dipilih. Pilih bahan di bawah, hasilnya muncul di <b>Langkah 3</b>.</>
              : <>Pilih satu resep di bawah. Bahannya otomatis terpilih dan hasilnya muncul di <b>Langkah 3</b>.</>}
          </span>
        ) : (
          <>
            <span>
              <b>{selectedIds.length}</b> bahan dipilih · kelengkapan gizi <b>{completedCoreCount}/4</b> · <b>{matchedRecipes.length}</b> resep cocok
            </span>
            <button type="button" onClick={() => scrollToSection && scrollToSection('section-hasil')} className={styles.statusBtn}>
              Lihat hasil <ArrowDown />
            </button>
          </>
        )}
      </div>

      {/* Kedua tab tetap terpasang (hanya disembunyikan) supaya pilihan filter tidak hilang saat berpindah tab. */}
      <div hidden={tab !== 'bahan'}>
        <IngredientSelector
          selectedIds={selectedIds}
          toggleItem={toggleItem}
          selectedItems={selectedItems}
          allItems={allItems}
          selectedAge={selectedAge}
        />
      </div>
      <div hidden={tab !== 'resep'}>
        <RecipeBrowser
          selectedAge={selectedAge}
          activeRecipeId={activeRecipe?.id}
          onPickRecipe={onPickRecipe}
        />
      </div>
    </section>
  );
}
