'use client';

import React from 'react';
import { ArrowDown, Info } from 'lucide-react';
import { cx } from '@/lib/cx';
import shared from '@/styles/shared.module.css';
import styles from './HowToUse.module.css';

// Panduan singkat di bagian atas halaman: dari mana mulai dan apa yang terjadi.
export default function HowToUse({ onStart }) {
  return (
    <section className={styles.howto} aria-label="Cara Penggunaan">
      <h2 className={styles.title}>Cara Penggunaan</h2>
      <p className={styles.lead}>
        Pilih bahan yang ada di dapur, lalu racik menu harian sendiri atau pakai resep rekomendasi sesuai usia bayi. Cukup tiga langkah.
      </p>
      <ol className={styles.steps}>
        <li className={styles.step}>
          <span className={styles.num}>1</span>
          <span><b>Pilih usia bayi.</b> Usia menentukan takaran, target kalori, resep, dan peringatan bahan.</span>
        </li>
        <li className={styles.step}>
          <span className={styles.num}>2</span>
          <span><b>Pilih bahan</b> yang ada di dapur, lalu cek kelengkapan gizinya.</span>
        </li>
        <li className={styles.step}>
          <span className={styles.num}>3</span>
          <span><b>Pilih cara menyusun menu:</b> <b>racik</b> menu harianmu sendiri, <b>atau pilih resep</b> rekomendasi.</span>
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
