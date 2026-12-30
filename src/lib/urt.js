// Perkiraan takaran sendok makan (sdm) bila tidak ada timbangan.
// 1 sdm ≈ 10 g: nasi, daging, ayam, ikan, hati mengikuti contoh porsi MPASI Kemenkes;
// umbi, sayur, tahu, tempe hanya perkiraan. Cairan: 1 sdm = 15 ml.
const SEPULUH_GRAM = ['nasi', 'daging_sapi', 'ayam', 'ikan', 'udang', 'hati_ayam', 'hati_sapi',
  'kentang', 'ubi', 'singkong', 'labu_kuning', 'jagung', 'tahu', 'tempe'];

export function toSdm(item, amount) {
  let perSdm = null;
  if (item.unit === 'ml') perSdm = 15;
  else if (item.unit === 'g' && (item.category === 'sayur' || SEPULUH_GRAM.includes(item.id))) perSdm = 10;
  const value = Number(amount) || 0;
  if (!perSdm || value <= 0) return null;
  const sdm = Math.max(0.5, Math.round((value / perSdm) * 2) / 2);
  return `${String(sdm).replace('.', ',')} sdm`;
}
