// TKPI 2017, per 100 g BDD: [kkal, protein, lemak, karbohidrat].
// Sumber: https://repository.stikespersadanabire.ac.id/assets/upload/files/docs_1634523137.pdf
// BELUM DICOCOKKAN dengan PDF: daging, ikan, udang, telur, keju, minyak, mentega, santan
// (disalin dari ekstrak bagian 4.6-4.10), gula, bakso ikan, serta semangka.
const TKPI = {
  // karbo
  nasi: [180, 3, 0.3, 39.8], kentang: [62, 2.1, 0.2, 13.5], ubi: [100, 0.7, 0.3, 23.8], jagung: [142, 5, 0.7, 30.3],
  singkong: [153, 1.2, 0.3, 36.4], oat: [379, 13.2, 6.5, 67.7], labu_kuning: [51, 1.7, 0.5, 10], mie: [88, 0.6, 3.3, 14],
  makaroni: [353, 8.7, 0.4, 78.7], roti: [248, 8, 1.2, 50], ketan: [163, 3, 0.4, 35.7], maizena: [341, 0.3, 0, 85],
  kulit_pangsit: [333, 9, 1, 77.2], gula: [394, 0, 0, 94],
  // hewani
  hati_ayam: [261, 27.4, 16.1, 1.6], hati_sapi: [132, 19.7, 3.2, 6], daging_sapi: [201, 18.8, 14, 0],
  telur: [154, 12.4, 10.8, 0.7], telur_puyuh: [116, 10.7, 7, 1.6], ikan: [125, 21.3, 3.4, 2.2], ayam: [298, 18.2, 25, 0],
  udang: [91, 21, 0.2, 0.1], bebek: [321, 16, 28.6, 0], bakso_ikan: [162, 4.9, 3, 27.8], sosis: [448, 14.5, 42.3, 2.3],
  // nabati
  tahu: [80, 10.9, 4.7, 0.8], tempe: [201, 20.8, 8.8, 13.5], kacang_merah: [144, 10, 1, 24.7],
  kacang_tanah: [220, 10.6, 18, 8], jamur: [30, 3.5, 0.2, 4], agar: [0, 0, 0, 0],
  // lemak, susu, cairan
  minyak: [884, 0, 100, 0], minyak_ayam: [900, 0, 100, 0], minyak_kelapa: [870, 1, 98, 0], santan: [122, 2, 10, 7.6],
  kaldu: [15, 1.5, 0.5, 0.5], mentega: [742, 0.5, 81.6, 1.4], keju: [326, 22.8, 20.3, 13.1], susu: [61, 3.2, 3.5, 4.3],
  yoghurt: [52, 3.3, 2.5, 4], minyak_wijen: [881, 0.2, 99.7, 0], cokelat: [615, 5.5, 42.6, 29.2],
  // sayur
  wortel: [28, 0.7, 0.5, 6.3], bayam: [23, 1.2, 0.6, 3.7], daun_kelor: [61, 6.1, 0.9, 10], brokoli: [25, 2.4, 0.2, 4.9],
  buncis: [30, 2.2, 0.2, 6.4], tomat: [24, 1.3, 0.5, 4.7], sawi: [28, 2.3, 0.3, 4], caisim: [20, 1.7, 0.4, 3.4],
  kacang_panjang: [39, 3, 0.6, 7.6], kacang_polong: [45, 3.3, 0.2, 9], labu_siam: [30, 0.6, 0.1, 6.7],
  bengkuang: [59, 1.4, 0.2, 12.8], daun_bawang: [41, 2, 0.3, 7.8], bawang_bombai: [43, 1.4, 0.2, 10.3], seledri: [23, 1, 0.1, 4.6],
  // buah
  alpukat: [85, 0.9, 6.5, 7.7], pisang: [108, 1, 0.8, 24.3], apel: [58, 0.3, 0.4, 14.9], pepaya: [46, 0.5, 0.1, 12.2],
  melon: [37, 0.6, 0.4, 7.8], semangka: [28, 0.5, 0.2, 6.9], stroberi: [37, 0.8, 0.5, 8.3], jeruk: [45, 0.9, 0.2, 11.2],
};

// Bukan data TKPI asli untuk bahan itu (estimasi, padanan, atau koreksi salah cetak).
export const PERKIRAAN = ['oat', 'minyak_ayam', 'kaldu', 'brokoli', 'kacang_polong', 'kulit_pangsit', 'bakso_ikan', 'pepaya'];

// 1 sdt = 5 g, 1 butir telur ayam = 50 g, 1 butir telur puyuh = 10 g, 1 ml = 1 g.
function grams(item, amount) {
  const perUnit = item.unit === 'sdt' ? 5 : item.unit === 'butir' ? (item.id === 'telur_puyuh' ? 10 : 50) : 1;
  return (Number(amount) || 0) * perUnit;
}

export function estimateKcal(item, amount) {
  const ref = TKPI[item.id];
  return ref ? grams(item, amount) / 100 * ref[0] : null;
}

// Komposisi energi MPASI menurut IDAI: karbo 35-60%, protein 10-15%, lemak 30-45%.
// https://www.idai.or.id/artikel/seputar-kesehatan-anak/nutrisi-pada-bayi-dan-batita-di-era-new-normal-pandemi-covid-19
export const MACROS = [
  { label: 'Karbohidrat', min: 0.35, max: 0.60, perGram: 4, index: 3 },
  { label: 'Protein', min: 0.10, max: 0.15, perGram: 4, index: 1 },
  { label: 'Lemak', min: 0.30, max: 0.45, perGram: 9, index: 2 },
];

export function estimateMacroKcal(items, amountOf, macro) {
  return Math.round(items.reduce((sum, item) => {
    const ref = TKPI[item.id];
    return ref ? sum + grams(item, amountOf(item)) / 100 * ref[macro.index] * macro.perGram : sum;
  }, 0));
}
