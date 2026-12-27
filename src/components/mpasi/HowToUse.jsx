'use client';

import React from 'react';
import { ArrowDown, Info } from 'lucide-react';
import { cx } from '@/lib/cx';
import shared from '@/styles/shared.module.css';
import styles from './HowToUse.module.css';

// Panduan singkat di bagian atas halaman: dari mana mulai dan apa yang terjadi.
export default function HowToUse({ onStart }) {
  return (
    <section className={styles.howto} aria-label="Cara memakai rekoMPASI">
      <h2 className={styles.title}>Cara memakai rekoMPASI</h2>
      <p className={styles.lead}>
        Pilih bahan yang ada di dapur, kami carikan resep yang cocok untuk usia bayi, sekaligus memeriksa apakah menunya sudah lengkap gizinya. Cukup tiga langkah.
      </p>
      <ol className={styles.steps}>
        <li className={styles.step}>
          <span className={styles.num}>1</span>
          <span><b>Pilih usia bayi.</b> Usia menentukan resep, tekstur, dan peringatan bahan.</span>
        </li>
        <li className={styles.step}>
          <span className={styles.num}>2</span>
          <span><b>Pilih bahan</b> yang ada di dapur, <b>atau pilih resep</b> langsung dari daftar.</span>
        </li>
        <li className={styles.step}>
          <span className={styles.num}>3</span>
          <span><b>Lihat hasilnya:</b> kelengkapan gizi, peringatan bahan, dan resep yang cocok.</span>
        </li>
      </ol>
      <button type="button" onClick={onStart} className={cx(shared.btnPrimary, shared.btnPrimaryMd)}>
        Mulai: pilih usia bayi <ArrowDown />
      </button>
      {/* <p className={styles.note}>
        <Info />
        <span>Aplikasi ini hanya alat bantu informasi untuk bayi sehat dan bukan pengganti konsultasi dengan dokter, bidan, atau ahli gizi.</span>
      </p> */}
    </section>
  );
}
