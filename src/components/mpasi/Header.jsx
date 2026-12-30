'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CalendarDays, Carrot, CheckCircle2, ChefHat, Sun, Moon, Download, Utensils } from 'lucide-react';
import { cx } from '@/lib/cx';
import shared from '@/styles/shared.module.css';
import styles from './Header.module.css';

function InstallIconButton() {
  const wrapRef = useRef(null);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isIos, setIsIos] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    const ios = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;

    setIsIos(ios);
    setInstalled(standalone);

    if (window.__pwaInstallPrompt && !standalone) {
      setDeferredPrompt(window.__pwaInstallPrompt);
    }

    const onBeforeInstall = (e) => {
      e.preventDefault();
      window.__pwaInstallPrompt = e;
      setDeferredPrompt(e);
    };

    const onInstalled = () => {
      window.__pwaInstallPrompt = null;
      setInstalled(true);
      setDeferredPrompt(null);
      setShowGuide(false);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  useEffect(() => {
    if (!showGuide) return;
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setShowGuide(false);
      }
    };
    document.addEventListener('pointerdown', onDocClick);
    return () => document.removeEventListener('pointerdown', onDocClick);
  }, [showGuide]);

  if (installed) return null;

  const handleClick = async () => {
    const promptEvent = deferredPrompt || window.__pwaInstallPrompt;
    if (promptEvent) {
      setShowGuide(false);
      await promptEvent.prompt();
      await promptEvent.userChoice;
      window.__pwaInstallPrompt = null;
      setDeferredPrompt(null);
      return;
    }
    setShowGuide((prev) => !prev);
  };

  return (
    <div ref={wrapRef} className={styles.installWrap}>
      <button
        type="button"
        onClick={handleClick}
        className={styles.iconBtn}
        aria-label="Install aplikasi rekoMPASI"
        title="Install aplikasi"
      >
        <Download />
      </button>

      {showGuide && (
        <div className={styles.iosPopover} role="dialog" aria-label="Panduan install aplikasi">
          {isIos ? (
            <p>
              Di Safari, ketuk <strong>Share</strong> lalu pilih <strong>Add to Home Screen</strong>.
            </p>
          ) : (
            <p>
              Popup install belum siap di sesi ini. Pastikan service worker aktif &amp; buka lewat HTTPS (Vercel/ngrok), atau pakai menu <strong>⋮ → Install app</strong>.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default function Header({ completedCoreCount, isDarkMode, setIsDarkMode, activeSection, scrollToSection }) {
  const navItems = [
    { id: 'section-usia', label: 'Usia', icon: CalendarDays },
    { id: 'section-bahan', label: 'Bahan', icon: Carrot },
    { id: 'section-hasil', label: 'Evaluasi', icon: CheckCircle2 },
    { id: 'section-racik', label: 'Racik', icon: Utensils },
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
            <InstallIconButton />
            <button
              type="button"
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={styles.iconBtn}
              aria-label={isDarkMode ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            >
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
                  type="button"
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