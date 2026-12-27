// Mesin inferensi rekoMPASI.
// Program ini hanya MENJALANKAN aturan; isi aturan ada di data/knowledge-base.json
// (basis pengetahuan). Mengubah aturan tidak perlu mengubah kode di file ini.

/** Kelompokkan bahan terpilih berdasarkan kategorinya. */
export function groupByCategory(items, categories = []) {
  const grouped = {};
  categories.forEach((c) => {
    grouped[c] = [];
  });
  items.forEach((item) => {
    (grouped[item.category] ||= []).push(item);
  });
  return grouped;
}

const countOf = (grouped, categories) =>
  categories.reduce((sum, c) => sum + (grouped[c] ? grouped[c].length : 0), 0);

/**
 * Aturan kelengkapan: sebuah kelompok gizi terpenuhi bila ada minimal satu bahan
 * dari salah satu kategori yang disebut aturan.
 */
export function evaluateCompleteness(items, rules, categories = []) {
  const grouped = groupByCategory(items, categories);
  const coreChecks = rules.map((rule) => ({
    key: rule.kunci,
    label: rule.label,
    ok: countOf(grouped, rule.jikaAdaKategori) > 0,
    ruleId: rule.id,
  }));
  const completedCoreCount = coreChecks.filter((c) => c.ok).length;
  return { grouped, coreChecks, completedCoreCount };
}

/**
 * Aturan kombinasi: bila jumlah bahan dari kategori-kategori yang disebut aturan
 * mencapai batas minimal, tampilkan catatan aturan tersebut.
 */
export function evaluateCombinations(items, age, rules) {
  const grouped = groupByCategory(items);
  const notes = [];
  rules.forEach((rule) => {
    if (countOf(grouped, rule.jikaKategori) < rule.jumlahMinimal) return;
    const names = rule.jikaKategori
      .flatMap((c) => grouped[c] || [])
      .map((i) => i.name)
      .join(' + ');
    let text = rule.teks;
    if (rule.petunjukUsia) {
      const hint = rule.petunjukUsia[age] ?? rule.petunjukUsia.lainnya ?? '';
      text = text.replace('{petunjukUsia}', hint);
    }
    notes.push({
      title: `${rule.judul} (${names})`,
      status: rule.status,
      text,
      ruleId: rule.id,
    });
  });
  return notes;
}

/** Aturan keamanan: peringatan untuk bahan berisiko menurut usia bayi. */
export function evaluateSafety(items, age, rules) {
  const warnings = [];
  items.forEach((item) => {
    rules.forEach((rule) => {
      if (item.category !== rule.jikaKategoriBahan) return;
      const berlakuPadaUsia = !rule.peringatanKecualiUsia.includes(age);
      const selaluUntukBahan = rule.peringatanSemuaUsiaUntukBahan.includes(item.id);
      if (berlakuPadaUsia || selaluUntukBahan) {
        warnings.push(`${item.name}: ${item.note || rule.teksCadangan}`);
      }
    });
  });
  return Array.from(new Set(warnings));
}

/**
 * Pencocokan resep: skor = jumlah bahan resep yang cocok x bobot
 * (+ bonus bila ada protein hewani yang cocok). Urut skor, lalu rasio kecocokan.
 */
export function scoreRecipes(items, age, recipes, config) {
  if (items.length === 0) return [];
  const stopWords = new Set(config.kataUmumDiabaikan);
  const namesLower = items.map((i) => i.name.toLowerCase().trim()).filter(Boolean);
  const idsNorm = new Set(items.map((i) => i.id.toLowerCase().replace(/-/g, '_')));

  const scored = recipes
    .filter((recipe) => recipe.ageGroups.includes(age))
    .map((recipe) => {
      const matchedNames = [];
      let hasHewaniMatch = false;
      recipe.ingredients.forEach((ing) => {
        const ingName = ing.name.toLowerCase();
        const matchId = (ing.matchedId || '').toLowerCase().replace(/-/g, '_');
        const byId = Boolean(matchId) && idsNorm.has(matchId);
        const byName =
          !matchId &&
          namesLower.some((fullName) => {
            const primaryToken = fullName.split('/')[0].split('(')[0].trim();
            if (primaryToken.length < config.panjangKataMinimal || stopWords.has(primaryToken)) {
              return false;
            }
            return ingName.includes(primaryToken);
          });
        if (byId || byName) {
          matchedNames.push(ing.name);
          if (ing.category === 'hewani') hasHewaniMatch = true;
        }
      });
      const totalIngredients = Math.max(recipe.ingredients.length, 1);
      return {
        recipe,
        score:
          matchedNames.length * config.bobotPerBahanCocok +
          (hasHewaniMatch ? config.bonusJikaProteinHewaniCocok : 0),
        matchRatio: matchedNames.length / totalIngredients,
        matchedNames,
      };
    });

  return scored
    .filter((item) => item.matchedNames.length > 0)
    .sort((a, b) => (b.score !== a.score ? b.score - a.score : b.matchRatio - a.matchRatio))
    .slice(0, config.jumlahMaksimal);
}

/** Periksa struktur basis pengetahuan; kembalikan daftar masalah (kosong = valid). */
export function validateKnowledgeBase(kb) {
  const problems = [];
  const kategori = Object.keys(kb.kategoriBahan || {});
  const ids = new Set();
  const cekId = (r, nama) => {
    if (!r.id) problems.push(`${nama}: aturan tanpa "id"`);
    else if (ids.has(r.id)) problems.push(`${nama}: id "${r.id}" dobel`);
    else ids.add(r.id);
  };
  const cekKategori = (list, label) =>
    (list || []).forEach((c) => {
      if (!kategori.includes(c)) problems.push(`${label}: kategori "${c}" tidak dikenal`);
    });

  (kb.aturanKelengkapan || []).forEach((r) => {
    cekId(r, 'aturanKelengkapan');
    if (!r.kunci || !r.label) problems.push(`${r.id}: "kunci" dan "label" wajib diisi`);
    cekKategori(r.jikaAdaKategori, r.id);
  });
  (kb.aturanKombinasi || []).forEach((r) => {
    cekId(r, 'aturanKombinasi');
    cekKategori(r.jikaKategori, r.id);
    if (!(r.jumlahMinimal >= 1)) problems.push(`${r.id}: "jumlahMinimal" harus angka >= 1`);
    if (!['good', 'caution'].includes(r.status)) problems.push(`${r.id}: "status" harus good atau caution`);
    if (!r.teks) problems.push(`${r.id}: "teks" wajib diisi`);
  });
  (kb.aturanKeamanan || []).forEach((r) => {
    cekId(r, 'aturanKeamanan');
    cekKategori([r.jikaKategoriBahan], r.id);
    if (!Array.isArray(r.peringatanKecualiUsia)) problems.push(`${r.id}: "peringatanKecualiUsia" harus daftar`);
    if (!Array.isArray(r.peringatanSemuaUsiaUntukBahan)) problems.push(`${r.id}: "peringatanSemuaUsiaUntukBahan" harus daftar`);
  });
  const rek = kb.aturanRekomendasiResep;
  if (!rek) problems.push('aturanRekomendasiResep tidak ada');
  else {
    ['bobotPerBahanCocok', 'bonusJikaProteinHewaniCocok', 'jumlahMaksimal', 'panjangKataMinimal'].forEach((k) => {
      if (typeof rek[k] !== 'number') problems.push(`aturanRekomendasiResep.${k} harus angka`);
    });
    if (!Array.isArray(rek.kataUmumDiabaikan)) problems.push('aturanRekomendasiResep.kataUmumDiabaikan harus daftar');
  }
  return problems;
}
