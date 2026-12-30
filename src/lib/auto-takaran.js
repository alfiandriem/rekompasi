// Takaran awal otomatis. Ini rancangan aplikasi, bukan angka resmi per bahan.
// Protein, lemak, sayur: takaran dasar (6-8 bln) x (target kkal / 200), dibagi bila lebih dari satu bahan.
// Karbo: mengisi sisa target kalori.
import { estimateKcal } from '../data/tkpi.js';

const GROUP = { hewani: 'protein', nabati: 'protein', lemak: 'lemak', sayur: 'sayur' };
const FIXED = ['gula', 'maizena'];
const STEP = { sdt: 0.5, butir: 0.5 };

const round = (value, unit) => {
  const step = STEP[unit] || 5;
  return Math.max(step, Math.round(value / step) * step);
};

export function autoAmounts(items, daily, edited = {}) {
  const result = {};
  if (!daily) return result;
  const scale = daily / 200;
  let used = 0;
  items.filter((i) => i.category !== 'karbo').forEach((item) => {
    const group = GROUP[item.category];
    const count = items.filter((i) => group && GROUP[i.category] === group).length;
    result[item.id] = group && item.amount ? round(item.amount * scale / count, item.unit) : item.amount;
    used += estimateKcal(item, edited[item.id] ?? result[item.id]) || 0;
  });

  const all = items.filter((i) => i.category === 'karbo');
  // gula dan maizena tidak boleh dipakai untuk mengisi sisa kalori
  all.filter((i) => FIXED.includes(i.id)).forEach((item) => {
    result[item.id] = item.amount ? round(item.amount * scale, item.unit) : 0;
    used += estimateKcal(item, edited[item.id] ?? result[item.id]) || 0;
  });
  const carbs = all.filter((i) => !FIXED.includes(i.id));
  // karbo yang tidak ada di TKPI tidak bisa dihitung, pakai takaran dasar
  carbs.forEach((item) => { if (!estimateKcal(item, 1)) result[item.id] = round(item.amount * scale, item.unit); });
  carbs.forEach((item) => { if (edited[item.id] !== undefined) used += estimateKcal(item, edited[item.id]) || 0; });
  const open = carbs.filter((i) => estimateKcal(i, 1) && edited[i.id] === undefined);
  open.forEach((item) => {
    const share = Math.max(0, daily - used) / open.length;
    result[item.id] = round(share / estimateKcal(item, 1), item.unit);
  });
  return result;
}
