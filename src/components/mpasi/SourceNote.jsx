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
        <b>Batas penggunaan.</b> Aplikasi ini hanya alat bantu informasi untuk bayi sehat dan bukan pengganti konsultasi
        dengan dokter, bidan, atau ahli gizi.
      </p>
    </footer>
  );
}
