'use client';

import React from 'react';
import { useMpasiChecker } from '@/hooks/useMpasiChecker';
import Header from '@/components/mpasi/Header';
import AgeSelector from '@/components/mpasi/AgeSelector';
import InputSelector from '@/components/mpasi/InputSelector';
import ResultChecker from '@/components/mpasi/ResultChecker';
import RecipeDetail from '@/components/mpasi/RecipeDetail';
import HowToUse from '@/components/mpasi/HowToUse';
import MyMenu from '@/components/mpasi/MyMenu';
import SourceNote from '@/components/mpasi/SourceNote';
import { ArrowUp } from 'lucide-react';
import { cx } from '@/lib/cx';
import shared from '@/styles/shared.module.css';
import styles from './page.module.css';

export default function MpasiCheckerPage() {
  const {
    selectedAge, setSelectedAge,
    selectedIds,
    isDarkMode, setIsDarkMode, setActiveRecipeId,
    allItems, selectedItems, guideline, coreChecks, completedCoreCount,
    safetyWarnings, doubleEvaluations, matchedRecipes, activeRecipe,
    toggleItem, applyRecipeIngredients, resetIngredients
  } = useMpasiChecker();

  const [activeSection, setActiveSection] = React.useState('section-usia');
  const [showBackToTop, setShowBackToTop] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );
    const sections = ['section-usia', 'section-bahan', 'section-hasil', 'section-racik', 'section-resep'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -100;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className={styles.app}>
      <Header
        completedCoreCount={completedCoreCount}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
      />

      <main className={cx(shared.container, styles.main)}>
        <HowToUse onStart={() => scrollToSection('section-usia')} />

        <div className={styles.layoutGrid}>
          <div className={styles.colLeft}>
            <div className={styles.inputSection}>
              <div id="section-usia" className={styles.scrollTarget}>
                <AgeSelector selectedAge={selectedAge} setSelectedAge={setSelectedAge} />
              </div>
              <div id="section-bahan" className={styles.scrollTarget}>
                <InputSelector
                  selectedIds={selectedIds}
                  toggleItem={toggleItem}
                  selectedItems={selectedItems}
                  resetIngredients={resetIngredients}
                  allItems={allItems}
                  completedCoreCount={completedCoreCount}
                  selectedAge={selectedAge}
                  activeRecipe={activeRecipe}
                  matchedRecipes={matchedRecipes}
                  onPickRecipe={(recipe) => {
                    applyRecipeIngredients(recipe);
                    setTimeout(() => scrollToSection('section-resep'), 50);
                  }}
                  scrollToSection={scrollToSection}
                />
              </div>
            </div>
          </div>

          <div className={styles.colRight}>
            <div id="section-hasil" className={styles.scrollTarget}>
              <ResultChecker
                selectedIds={selectedIds}
                safetyWarnings={safetyWarnings}
                coreChecks={coreChecks}
                doubleEvaluations={doubleEvaluations}
                onSelectRecipe={(id) => setActiveRecipeId(id)}
                onApplyIngredients={applyRecipeIngredients}
                matchedRecipes={matchedRecipes}
                selectedAge={selectedAge}
              />
            </div>

            <div id="section-racik" className={styles.scrollTarget}>
            <MyMenu
              selectedItems={selectedItems}
              coreChecks={coreChecks}
              safetyWarnings={safetyWarnings}
              guideline={guideline}
              toggleItem={toggleItem}
              onReset={resetIngredients}
            />
            </div>

            <div id="section-resep" className={styles.scrollTarget}>
              <RecipeDetail
                activeRecipe={activeRecipe}
                guideline={guideline}
                selectedAge={selectedAge}
                matchedRecipes={matchedRecipes}
                onSelectRecipe={(id) => setActiveRecipeId(id)}
                onApplyIngredients={applyRecipeIngredients}
                hasSelectedIngredients={selectedIds.length > 0}
                scrollToSection={scrollToSection}
              />
            </div>
          </div>
        </div>

        <SourceNote />
      </main>

      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={styles.backToTop}
          aria-label="Kembali ke atas"
        >
          <ArrowUp />
        </button>
      )}
    </div>
  );
}
