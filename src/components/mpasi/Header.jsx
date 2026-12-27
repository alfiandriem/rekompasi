'use client';

import React from 'react';
import { CalendarDays, Carrot, CheckCircle2, ChefHat, Sun, Moon } from 'lucide-react';
import { cx } from '@/lib/cx';
import shared from '@/styles/shared.module.css';
import styles from './Header.module.css';

export default function Header({ completedCoreCount, isDarkMode, setIsDarkMode, activeSection, scrollToSection }) {
  const navItems = [
    { id: 'section-usia', label: 'Usia', icon: CalendarDays },
    { id: 'section-bahan', label: 'Bahan', icon: Carrot },
    { id: 'section-hasil', label: 'Evaluasi', icon: CheckCircle2 },
    { id: 'section-resep', label: 'Resep', icon: ChefHat },
  ];

  return (
    <>
      <header className={styles.header}>
        <div className={cx(shared.container, styles.headerTop)}>
          <div className={styles.brand}>
            <img
              src="/images/icon-rekompasi.png"
              alt="rekoMPASI"
              className={styles.brandIcon}
            />
            <div className={styles.brandText}>
              <h1 className={cx(styles.brandTitle, isDarkMode && styles.brandTitleDark)}>
                rekoMPASI
              </h1>
              <p className={cx(styles.brandSubtitle, isDarkMode && styles.brandSubtitleDark)}>
                Rekomendasi MPASI Sesuai Usia Bayi
              </p>
            </div>
          </div>

          <div className={styles.headerActions}>
            <div
              className={styles.progressPill}
              title="Jumlah kelompok gizi yang sudah ada di menu, dari 4 kelompok: karbohidrat, protein hewani, lemak, sayur atau buah"
            >
              <span className={styles.progressPillLabel}>Kelengkapan:</span>
              <span
                className={cx(
                  styles.progressPillValue,
                  completedCoreCount === 4 ? styles.progressPillValueComplete : styles.progressPillValuePartial
                )}
              >
                {completedCoreCount}/4
              </span>
            </div>
            <button onClick={() => setIsDarkMode(!isDarkMode)} className={styles.iconBtn}>
              {isDarkMode ? <Sun /> : <Moon />}
            </button>
          </div>
        </div>

        <div className={styles.nav}>
          <div className={styles.navInner}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={cx(styles.navItem, isActive && styles.isActive)}
                >
                  <Icon className={styles.navIcon} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Di HP, menu pindah ke bawah layar agar mudah dijangkau ibu jari */}
      <nav className={styles.bottomNav} aria-label="Navigasi bagian halaman">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={cx(styles.bottomItem, isActive && styles.isActive)}
              aria-current={isActive ? 'true' : undefined}
            >
              <Icon />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}