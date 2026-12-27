import knowledgeBase from '@/data/knowledge-base.json';
import {
  evaluateCompleteness,
  evaluateCombinations,
  evaluateSafety,
  scoreRecipes,
  validateKnowledgeBase,
} from '@/lib/inference-engine';

// Aturan dibaca dari basis pengetahuan (data/knowledge-base.json) dan dijalankan
// oleh mesin inferensi (lib/inference-engine.js). Fungsi di bawah hanya penghubung.
if (process.env.NODE_ENV !== 'production') {
  const problems = validateKnowledgeBase(knowledgeBase);
  if (problems.length > 0) {
    throw new Error('knowledge-base.json tidak valid:\n- ' + problems.join('\n- '));
  }
}

export function getMatchedRecipes(selectedItems, selectedAge, allRecipes) {
  return scoreRecipes(selectedItems, selectedAge, allRecipes, knowledgeBase.aturanRekomendasiResep);
}

export function getCoreChecks(selectedItems) {
  return evaluateCompleteness(
    selectedItems,
    knowledgeBase.aturanKelengkapan,
    Object.keys(knowledgeBase.kategoriBahan)
  );
}

export function getDoubleEvaluations(selectedItems, selectedAge) {
  return evaluateCombinations(selectedItems, selectedAge, knowledgeBase.aturanKombinasi);
}

export function getSafetyWarnings(selectedItems, selectedAge) {
  return evaluateSafety(selectedItems, selectedAge, knowledgeBase.aturanKeamanan);
}

function formatCleanNumber(value) {
    const rounded = Math.round(value * 10) / 10;
    return rounded % 1 === 0 ? `${rounded}` : `${rounded}`.replace('.', ',');
}
function formatSpoonFraction(value) {
    if (value <= 0)
        return '¼';
    if (value < 0.375)
        return '¼';
    const roundedHalf = Math.round(value * 2) / 2;
    const whole = Math.floor(roundedHalf);
    const hasHalf = roundedHalf % 1 !== 0;
    if (whole === 0 && hasHalf)
        return '½';
    if (whole > 0 && hasHalf)
        return `${whole}½`;
    return `${whole}`;
}
function parseNumericAmount(raw) {
    const trimmed = raw.trim();
    const mixedMatch = trimmed.match(/^(\d+)\s*½$/);
    if (mixedMatch) {
        return parseInt(mixedMatch[1], 10) + 0.5;
    }
    if (trimmed === '½')
        return 0.5;
    if (trimmed === '¼')
        return 0.25;
    const fracMatch = trimmed.match(/^(\d+)\s*\/\s*(\d+)$/);
    if (fracMatch) {
        const den = parseInt(fracMatch[2], 10);
        return den > 0 ? parseInt(fracMatch[1], 10) / den : null;
    }
    const num = parseFloat(trimmed.replace(',', '.'));
    return Number.isNaN(num) ? null : num;
}
function scaleAmountText(amount, divisor) {
    if (divisor <= 1)
        return amount;
    // 1. Pecahan campuran atau setengah/seperempat (misal "1½ sdm", "½ butir")
    // 2. Pecahan biasa (misal "1/2 butir", "1/3 buah")
    // 3. Angka bulat atau desimal (misal "60 gram", "7,5 ml")
    const match = amount.match(/^((?:\d+\s*)?[½¼]|\d+\s*\/\s*\d+|\d+(?:[.,]\d+)?)\s*(.*)$/);
    if (!match)
        return amount;
    const parsed = parseNumericAmount(match[1]);
    const rest = match[2].trim();
    if (parsed === null || parsed <= 0)
        return amount;
    const scaled = parsed / divisor;
    if (/^(sdm|sdt)\b/i.test(rest)) {
        return `${formatSpoonFraction(scaled)} ${rest}`.trim();
    }
    return `${formatCleanNumber(scaled)} ${rest}`.trim();
}
export function formatIngredientAmount(amount, category, ingredientName = '', unitMode = 'gram', servings = 1, portionMode = 'recipe') {
    const divisor = portionMode === 'single' && servings > 1 ? servings : 1;
    const scaledAmount = scaleAmountText(amount, divisor);
    if (unitMode === 'gram' ||
        /(sdm|sdt|butir|buah|lembar|batang|siung|kuntum|secukupnya)/i.test(scaledAmount)) {
        return scaledAmount;
    }
    const match = scaledAmount.match(/(\d+(?:[.,]\d+)?)\s*(gram|gr|g|ml|cc)\b/i);
    if (!match)
        return scaledAmount;
    const num = parseFloat(match[1].replace(',', '.'));
    const unit = match[2].toLowerCase();
    const nameLower = ingredientName.toLowerCase();
    if (Number.isNaN(num) || num <= 0)
        return scaledAmount;
    if (unit === 'ml' || unit === 'cc') {
        if (num < 15) {
            return `± ${formatSpoonFraction(num / 5)} sdt`;
        }
        return `± ${formatSpoonFraction(num / 15)} sdm`;
    }
    let gramPerSdm = 15;
    if (category === 'sayur') {
        gramPerSdm = 10;
    }
    else if (category === 'karbo') {
        if (nameLower.includes('beras') ||
            nameLower.includes('tepung') ||
            nameLower.includes('oat')) {
            gramPerSdm = 12;
        }
        else if (nameLower.includes('kentang')) {
            gramPerSdm = 20;
        }
    }
    const sdmCount = num / gramPerSdm;
    if (sdmCount < 0.5) {
        return `± ${formatSpoonFraction(num / (gramPerSdm / 3))} sdt`;
    }
    return `± ${formatSpoonFraction(sdmCount)} sdm`;
}
