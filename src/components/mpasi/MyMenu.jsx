'use client';

import React, { useState } from 'react';
import { estimateKcal, estimateMacroKcal, MACROS, PERKIRAAN } from '@/data/tkpi';
import { toSdm } from '@/lib/urt';
import { autoAmounts } from '@/lib/auto-takaran';
import shared from '@/styles/shared.module.css';
import styles from './MyMenu.module.css';

export default function MyMenu({
  selectedItems, coreChecks, safetyWarnings, guideline, toggleItem, onReset,
}) {
  const [amounts, setAmounts] = useState({});

  const auto = autoAmounts(selectedItems, guideline?.targetEnergyKcal, amounts);
  const amountOf = (item) => amounts[item.id] ?? auto[item.id] ?? item.amount;

  const estimates = selectedItems.map((i) => estimateKcal(i, amountOf(i)));
  const kcal = Math.round(estimates.reduce((sum, k) => sum + (k || 0), 0));
  const uncounted = selectedItems.filter((_, i) => estimates[i] === null).map((i) => i.name);
  const daily = guideline?.targetEnergyKcal;
  const missing = coreChecks.filter((c) => !c.ok);

  return (
    <section className={shared.card}>
      <h2 className={shared.cardTitle}>Racik Menu Harianmu</h2>

      {selectedItems.length === 0 ? (
        <p className={styles.hint}>Pilih bahan di Langkah 2. Takarannya akan terisi otomatis di sini.</p>
      ) : (
        <>
          <p className={styles.hint}>Takaran awal dihitung otomatis sesuai usia. Sesuaikan dengan kemampuan makan anak.</p>
          <p className={styles.hint}><b>Hitungan ini untuk sehari.</b> Resep rekomendasi punya porsinya sendiri, jadi angkanya tidak perlu disamakan.</p>
          <button type="button" className={styles.btn} onClick={() => { setAmounts({}); onReset(); }}>Mulai ulang</button>{' '}
          {Object.keys(amounts).length > 0 && (
            <button type="button" className={styles.btn} onClick={() => setAmounts({})}>Hitung ulang takaran</button>
          )}
          {selectedItems.map((item) => (
            <div key={item.id} className={styles.row}>
              <div className={styles.info}>
                <b>{item.name}</b>
                <small>{estimateKcal(item, amountOf(item)) === null ? 'Kalori belum tersedia' : `≈ ${Math.round(estimateKcal(item, amountOf(item)))} kkal${PERKIRAAN.includes(item.id) ? ' (perkiraan)' : ''}`}</small>
                {toSdm(item, amountOf(item)) && <small>Tanpa timbangan: kira-kira {toSdm(item, amountOf(item))}</small>}
              </div>
              <input
                className={styles.input}
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={amountOf(item)}
                onChange={(e) => setAmounts({ ...amounts, [item.id]: e.target.value })}
                aria-label={`Takaran ${item.name}`}
              />
              <span className={styles.unit}>{item.unit}</span>
              <button type="button" className={styles.btn} onClick={() => toggleItem(item.id)} aria-label={`Hapus ${item.name}`}>×</button>
            </div>
          ))}

          <p className={styles.sticky}><b>Total: {kcal} kkal{daily ? ` dari ±${daily} kkal MPASI per hari` : ''}</b></p>
          {daily > 0 && (
            <>
              <div className={kcal !== daily ? styles.off : undefined}>
              <progress className={styles.bar} max={daily} value={Math.min(kcal, daily)} aria-label="Kalori harian" />
              <p className={styles.hint}>
                {kcal < daily ? `Masih kurang sekitar ${daily - kcal} kkal. Tambah takaran atau bahan.`
                  : kcal <= daily ? `✅ Sudah sesuai kebutuhan harian.`
                  : `Lebih sekitar ${kcal - daily} kkal dari perkiraan kebutuhan harian. Kurangi takaran.`}
              </p>
              </div>
              <p className={styles.hint}>Ini total sehari, jangan diberikan sekaligus. Anjuran: {guideline.frequency}.</p>
            </>
          )}
          {daily > 0 && MACROS.map((m) => {
            const value = estimateMacroKcal(selectedItems, amountOf, m);
            const low = Math.round(daily * m.min);
            const high = Math.round(daily * m.max);
            const status = value < low ? 'kurang' : value > high ? 'lebih' : 'sesuai';
            return (
              <div key={m.label} className={status === 'sesuai' ? undefined : styles.off}>
                <p className={styles.hint}>{m.label}: {value} kkal (anjuran {low}–{high}) · {status}</p>
                <progress className={styles.bar} max={high} value={Math.min(value, high)} aria-label={m.label} />
              </div>
            );
          })}
          {uncounted.length > 0 && <p className={styles.warn}>Belum dihitung: {uncounted.join(', ')}. Kalori sebenarnya lebih tinggi.</p>}

          {selectedItems.some((i) => i.id === 'keju') && <p className={styles.warn}>Keju mengandung garam. Pakai sedikit saja.</p>}
          <details className={styles.hint}>
            <summary>Cara menghitung</summary>
            <p className={styles.hint}>Kalori dan zat gizi diperkirakan dari TKPI 2017.</p>
          <p className={styles.hint}>Takaran sendok makan peres, bahan dicincang atau dilumatkan. Daging dan ikan dihitung dari data mentah. Hasilnya tidak setepat timbangan.</p>
          </details>

          <p className={styles.hint}>
            {missing.length === 0
              ? '✅ Kelompok gizi sudah lengkap.'
              : `Belum ada: ${missing.map((c) => c.label).join(', ')}.`}
          </p>
          {safetyWarnings.length > 0 && (
            <p className={styles.warn}>⚠️ Ada bahan berisiko untuk usia ini. Baca peringatan di Langkah 3.</p>
          )}
        </>
      )}
    </section>
  );
}
