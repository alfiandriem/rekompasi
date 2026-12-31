'use client';

import React from 'react';
import styles from './SourceNote.module.css';

// Catatan sumber data di bagian bawah halaman.
export default function SourceNote() {
  return (
    <footer className={styles.note}>
      <p>
        <b>Sumber data.</b> Resep dan nilai gizi per porsi berasal dari buku 78 Resep MPASI (dr. Meta Hanindita, Sp.A.(K)) dan
        materi resep Kementerian Kesehatan RI (Buku KIA). Pembagian kelompok usia mengikuti Kementerian Kesehatan (6–8, 9–11, dan 12–23 bulan).
        Kandungan gizi per porsi ditampilkan sesuai sumber resep.
      </p>
      <p>
        <b>Racik Menu Harianmu.</b> Kandungan gizi bahan dari TKPI 2017 (sebagian berupa perkiraan). Komposisi energi (karbohidrat 35–60%, protein 10–15%, lemak 30–45%) dari{' '}
        <a href="https://www.idai.or.id/artikel/seputar-kesehatan-anak/nutrisi-pada-bayi-dan-batita-di-era-new-normal-pandemi-covid-19" target="_blank" rel="noreferrer">artikel Ikatan Dokter Anak Indonesia (IDAI), 2020</a>.
 Target energi MPASI per hari (200, 300, dan 550 kkal) sesuai Buku KIA 2024, Kementerian Kesehatan RI.
        Takaran otomatis adalah rancangan aplikasi, bukan takaran resmi. Konversi sendok makan hanya perkiraan.
      </p>
      <p>
        <b>Batas penggunaan.</b> Aplikasi ini hanya alat bantu informasi untuk bayi sehat dan bukan pengganti konsultasi
        dengan dokter, bidan, atau ahli gizi.
      </p>
    </footer>
  );
}
