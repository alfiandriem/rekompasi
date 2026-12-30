'use client';

import React, { useState } from 'react';
import { ChefHat, ChevronRight, Info, BookOpen, Scale, Utensils, List, Share2 } from 'lucide-react';
import { formatIngredientAmount } from '@/lib/mpasi-utils';
import { cx } from '@/lib/cx';
import shared from '@/styles/shared.module.css';
import styles from './RecipeDetail.module.css';
import BowlIllustration from './BowlIllustration';

const fmtNum = (n) => String(n).replace('.', ',');

// Nama bahan resep yang belum ada di pilihan pengguna ("bahan yang kurang").
const shortName = (name) => name.split(',')[0].replace(/\s*\([^)]*\)\s*/g, ' ').trim();
const missingIngredients = (recipe, matchedNames) => {
  const have = new Set(matchedNames);
  return Array.from(new Set(recipe.ingredients.filter((i) => !have.has(i.name)).map((i) => shortName(i.name))));
};
const summarizeNames = (names, max = 3) =>
  names.length <= max ? names.join(', ') : `${names.slice(0, max).join(', ')} +${names.length - max} lainnya`;

export default function RecipeDetail({
  activeRecipe, guideline, selectedAge, matchedRecipes, onSelectRecipe, onApplyIngredients,
  hasSelectedIngredients = false, scrollToSection
}) {
  const [unitMode, setUnitMode] = useState('gram'); // 'gram' | 'spoon'
  const [portionMode, setPortionMode] = useState('recipe'); // 'recipe' | 'single'

  const handleJumpInput = () => {
    if (scrollToSection) {
      scrollToSection('section-bahan');
    } else {
      document.getElementById('section-bahan')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (activeRecipe) {
    const n = activeRecipe.nutritionPerServing;

    // Susun teks resep lalu buka WhatsApp (sesuai pilihan porsi dan satuan yang sedang aktif).
    const handleShare = () => {
      const amountOf = (ing) =>
        formatIngredientAmount(ing.amount, ing.category, ing.name, unitMode, activeRecipe.servings, portionMode);
      const porsi = portionMode === 'single' ? '1 porsi' : `${activeRecipe.servings} porsi`;
      const lines = [
        `*${activeRecipe.title}*`,
        `${activeRecipe.category} · ${porsi} · usia ${guideline.label}`,
        '',
        '*Bahan:*',
        ...activeRecipe.ingredients.map((ing) => `- ${ing.name} (${amountOf(ing)})`),
      ];
      if (activeRecipe.spices.length > 0) lines.push(`Bumbu: ${activeRecipe.spices.join(', ')}`);
      lines.push('', '*Langkah:*', ...activeRecipe.steps.map((st, i) => `${i + 1}. ${st}`));
      const note = activeRecipe.servingNotesByAge[selectedAge];
      if (note) lines.push('', `*Cara penyajian (usia ${guideline.label}):* ${note}`);
      lines.push('', `Sumber: ${activeRecipe.sourceRef}`, 'Dibagikan dari rekoMPASI');
      window.open(`https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
    };

    return (
      <section className={cx(shared.card, styles.recipeCard)}>
        <div className={styles.recipeHeader}>
          <div className={styles.recipeHeaderMain}>
            <div className={styles.recipeTopRow}>
              <div className={styles.tagLabel}>
                <ChefHat /> Resep Terpilih
              </div>
              <button type="button" onClick={handleShare} className={styles.shareBtn}>
                <Share2 />
                Bagikan ke WhatsApp
              </button>
            </div>
            <h3 className={styles.recipeTitle}>{activeRecipe.title}</h3>
            <p className={styles.recipeMeta}>
              {activeRecipe.category} • {activeRecipe.servings} porsi
            </p>
            <p className={styles.recipeSource}>Sumber resep: {activeRecipe.sourceRef}</p>
          </div>
        </div>

        <div className={styles.recipeBody}>
          <div className={styles.servingNote}>
            <div className={styles.servingNoteTitle}>
              <Info /> Cara Penyajian (Usia {guideline.label})
            </div>
            <p className={styles.servingNoteText}>{activeRecipe.servingNotesByAge[selectedAge]}</p>
          </div>

          <div className={styles.recipeColumns}>
            <div>
              <div className={styles.ingredientsHead}>
                <h4 className={styles.ingredientsTitle}>
                  Bahan-bahan{' '}
                  <span className={styles.ingredientsTitleNote}>
                    ({portionMode === 'single' ? '1 porsi' : `${activeRecipe.servings} porsi`}):
                  </span>
                </h4>

                <div className={styles.ingredientsToggles}>
                  {/* Switch Porsi: Resep Asli vs 1 Porsi */}
                  {activeRecipe.servings > 1 && (
                    <div className={styles.toggleGroup}>
                      <span className={styles.toggleLabel}>Porsi</span>
                      <div className={cx(styles.segmented, styles.segmentedBordered)}>
                        <button
                          type="button"
                          onClick={() => setPortionMode('recipe')}
                          className={cx(styles.segmentedBtn, portionMode === 'recipe' && styles.isActive)}
                        >
                          {activeRecipe.servings} Porsi
                        </button>
                        <button
                          type="button"
                          onClick={() => setPortionMode('single')}
                          className={cx(styles.segmentedBtn, portionMode === 'single' && styles.isActive)}
                        >
                          1 Porsi
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Switch Satuan: Gram / ml vs Sendok */}
                  <div className={styles.toggleGroup}>
                    <span className={styles.toggleLabel}>Satuan</span>
                    <div className={cx(styles.segmented, styles.segmentedBordered)}>
                      <button
                        type="button"
                        onClick={() => setUnitMode('gram')}
                        className={cx(styles.segmentedBtn, unitMode === 'gram' && styles.isActive)}
                      >
                        Gram / ml
                      </button>
                      <button
                        type="button"
                        onClick={() => setUnitMode('spoon')}
                        className={cx(styles.segmentedBtn, unitMode === 'spoon' && styles.isActive)}
                      >
                        Sendok
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <ul className={styles.ingredientsItems}>
                {activeRecipe.ingredients.map((ing, i) => (
                  <li key={i} className={styles.ingredientsItem}>
                    <ChevronRight className={styles.ingredientsChevron} />
                    <span>
                      <strong className={styles.ingredientsName}>{ing.name}</strong>{' '}
                      <span className={styles.ingredientsAmount}>
                        (
                        {formatIngredientAmount(
                          ing.amount,
                          ing.category,
                          ing.name,
                          unitMode,
                          activeRecipe.servings,
                          portionMode
                        )}
                        )
                      </span>
                    </span>
                  </li>
                ))}
              </ul>

              {activeRecipe.spices.length > 0 && (
                <div className={styles.spices}>
                  <span className={styles.spicesLabel}>Bumbu:</span>
                  <p className={styles.spicesText}>{activeRecipe.spices.join(', ')}.</p>
                </div>
              )}
            </div>

            <div>
              <h4 className={styles.stepsTitle}>Langkah Pembuatan:</h4>
              <ol className={styles.stepsList}>
                {activeRecipe.steps.map((step, i) => (
                  <li key={i} className={styles.stepsItem}>
                    <span className={styles.stepsNumber}>{i + 1}</span>
                    <span className={styles.stepsText}>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className={styles.recipeSection}>
            <div className={styles.sectionLabel}>Kandungan gizi per porsi</div>
            <div className={styles.nutriGrid}>
              {[
                { name: 'Energi', value: n.energyKcal, unit: 'kkal', hex: '#10b981' },
                { name: 'Karbohidrat', value: n.carbsGram, unit: 'g', hex: '#f59e0b' },
                { name: 'Lemak', value: n.fatGram, unit: 'g', hex: '#0ea5e9' },
                { name: 'Protein', value: n.proteinGram, unit: 'g', hex: '#f43f5e' },
                { name: 'Zat besi', value: n.ironMg, unit: 'mg', hex: '#8b5cf6' },
                { name: 'Zink', value: n.zincMg, unit: 'mg', hex: '#64748b' },
              ].map((t) => (
                <div key={t.name} className={styles.nutriTile}>
                  <span className={styles.nutriName}>
                    <span className={styles.nutriDot} style={{ backgroundColor: t.hex }} />
                    {t.name}
                  </span>
                  <span className={styles.nutriValue}>
                    {fmtNum(t.value)} <span className={styles.nutriUnit}>{t.unit}</span>
                  </span>
                </div>
              ))}
            </div>
            <p className={shared.chartNote}>Nilai per porsi sesuai sumber resep. Resep ini menghasilkan {activeRecipe.servings} porsi.</p>
          </div>

          <div className={styles.recipeSection}>
            <div className={styles.sectionLabel}>Resep lain yang cocok dengan bahanmu:</div>
            <p className={shared.chartNote}>Angka pada tombol = jumlah bahan resep yang cocok dengan bahan yang kamu pilih, dan "Kurang" = bahan resep yang belum kamu pilih. Urut dari yang paling banyak cocok.</p>
            <div className={styles.relatedList}>
              {matchedRecipes.map(({ recipe, matchedNames }) => {
                const isActive = activeRecipe?.id === recipe.id;
                const kurang = missingIngredients(recipe, matchedNames);
                return (
                  <button
                    key={recipe.id}
                    type="button"
                    onClick={() => {
                      onSelectRecipe(recipe.id);
                      onApplyIngredients(recipe);
                    }}
                    className={cx(styles.relatedBtn, isActive && styles.isActive)}
                  >
                    <span className={styles.relatedBtnMain}>
                      {recipe.title}
                      <span className={styles.relatedBtnScore} title={`${matchedNames.length} dari ${recipe.ingredients.length} bahan resep cocok dengan pilihanmu`}>{matchedNames.length} dari {recipe.ingredients.length} bahan</span>
                    </span>
                    {kurang.length > 0 && <span className={styles.relatedMissing}>Kurang: {summarizeNames(kurang)}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (matchedRecipes.length > 0) {
    return (
      <section className={shared.card}>
        <div className={cx(shared.cardHeading, styles.headingRow)}>
          <ChefHat className={styles.headingIcon} />
          <h2 className={styles.headingTitle}>Pilih Resep Rekomendasi</h2>
        </div>
        {/* <p className={styles.recipeEmptyText}>Pilih salah satu resep yang cocok dengan bahanmu untuk melihat detail gizi dan cara pembuatannya.</p> */}
        <p className={styles.recipeEmptyText}>Angka pada tombol = jumlah bahan resep yang cocok dengan bahan yang kamu pilih, dan "Kurang" = bahan resep yang belum kamu pilih. Urut dari yang paling banyak cocok.</p>
        <div className={cx(styles.recipeEmptyActions, styles.actionsLeft)}>
          {matchedRecipes.map(({ recipe, matchedNames }) => (
            <button
              key={recipe.id}
              type="button"
              onClick={() => {
                onSelectRecipe(recipe.id);
                onApplyIngredients(recipe);
              }}
              className={styles.recipeSuggestBtn}
            >
              <span>{recipe.title} · {matchedNames.length} dari {recipe.ingredients.length} bahan cocok</span>
              {missingIngredients(recipe, matchedNames).length > 0 && (
                <span className={styles.suggestMissing}>Kurang: {summarizeNames(missingIngredients(recipe, matchedNames))}</span>
              )}
            </button>
          ))}
        </div>
      </section>
    );
  }

  if (hasSelectedIngredients) {
    return (
      <section className={cx(shared.card, shared.cardCenterSm)}>
        <BowlIllustration className={styles.recipeEmptyArt} />
        <h2 className={cx(styles.recipeEmptyTitle, styles.recipeEmptyTitleSm)}>Tambah Bahan Lagi</h2>
        <p className={cx(styles.recipeEmptyText, styles.recipeEmptyTextSm)}>
          Bahan yang dipilih belum cocok dengan rekomendasi resep mana pun sesuai usia bayi. Tambahkan bahan lain agar resep yang sesuai bisa muncul.
        </p>
        <button type="button" onClick={handleJumpInput} className={cx(shared.btnPrimary, shared.btnPrimaryMd)}>
          <List />
          Pilih Bahan
        </button>
      </section>
    );
  }

  return (
    <section className={shared.card}>
      <h2 className={styles.guideTitle}>
        <BookOpen /> Panduan Usia {guideline.label}
      </h2>
      <div className={styles.guideGrid}>
        <div className={styles.guideBox}>
          <div className={styles.guideBoxTitle}><Scale /> Porsi & Frekuensi</div>
          <ul className={styles.guideList}>
            <li>• {guideline.portionVolume}</li>
            <li>• {guideline.frequency}</li>
            <li>• Selingan: {guideline.snackFrequency}</li>
          </ul>
        </div>
        <div className={styles.guideBox}>
          <div className={styles.guideBoxTitle}><Utensils /> Tekstur</div>
          <p className={styles.guideText}>{guideline.texture}</p>
        </div>
      </div>
    </section>
  );
}