import { useState, useMemo, useEffect, useCallback } from 'react';
import { MPASI_RECIPES } from '@/data/recipes';
import { PRESET_INGREDIENTS, AGE_OPTIONS } from '@/data/ingredients';
import { WHO_KEMENKES_GUIDELINES } from '@/data/guidelines';
import { getMatchedRecipes, getCoreChecks, getDoubleEvaluations, getSafetyWarnings, } from '@/lib/mpasi-utils';
export function useMpasiChecker() {
    const [selectedAge, setSelectedAge] = useState('6-8m');
    // Ingat usia bayi yang terakhir dipilih (disimpan di peramban pengguna).
    const [ageLoaded, setAgeLoaded] = useState(false);
    useEffect(() => {
        try {
            const saved = window.localStorage.getItem('rekompasi:usia');
            if (saved && AGE_OPTIONS.some((a) => a.id === saved)) setSelectedAge(saved);
        }
        catch { /* penyimpanan tidak tersedia: abaikan */ }
        setAgeLoaded(true);
    }, []);
    useEffect(() => {
        if (!ageLoaded) return;
        try { window.localStorage.setItem('rekompasi:usia', selectedAge); }
        catch { /* abaikan */ }
    }, [selectedAge, ageLoaded]);
    const [selectedIds, setSelectedIds] = useState([]);
    const [activeRecipeId, setActiveRecipeId] = useState('');
    const [isDarkMode, setIsDarkMode] = useState(false);
    const allItems = PRESET_INGREDIENTS;
    const selectedItems = useMemo(() => {
        const selectedSet = new Set(selectedIds);
        return allItems.filter((item) => selectedSet.has(item.id));
    }, [allItems, selectedIds]);
    const guideline = WHO_KEMENKES_GUIDELINES[selectedAge];
    const { grouped, coreChecks, completedCoreCount } = useMemo(() => getCoreChecks(selectedItems), [selectedItems]);
    const safetyWarnings = useMemo(() => getSafetyWarnings(selectedItems, selectedAge), [selectedItems, selectedAge]);
    const doubleEvaluations = useMemo(() => getDoubleEvaluations(selectedItems, selectedAge), [selectedItems, selectedAge]);
    const matchedRecipes = useMemo(() => getMatchedRecipes(selectedItems, selectedAge, MPASI_RECIPES), [selectedItems, selectedAge]);
    // Jangan auto-pilih resep pertama; hanya reset jika resep yang dipilih user
    // sudah tidak cocok lagi atau daftar resep kosong.
    useEffect(() => {
        if (!activeRecipeId)
            return;
        const isCurrentStillMatched = matchedRecipes.some((m) => m.recipe.id === activeRecipeId);
        if (!isCurrentStillMatched) {
            setActiveRecipeId('');
        }
    }, [matchedRecipes, activeRecipeId]);
    const activeRecipe = useMemo(() => {
        return MPASI_RECIPES.find((r) => r.id === activeRecipeId) || null;
    }, [activeRecipeId]);
    const toggleItem = useCallback((id) => {
        setSelectedIds((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]);
    }, []);
    const applyRecipeIngredients = useCallback((recipe) => {
        const ids = Array.from(new Set(recipe.ingredients
            .map((ing) => ing.matchedId)
            .filter((id) => Boolean(id))));
        setSelectedIds(ids);
        setActiveRecipeId(recipe.id);
    }, []);
    const resetIngredients = useCallback(() => {
        setSelectedIds([]);
        setActiveRecipeId('');
    }, []);
    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        }
        else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);
    return {
        selectedAge,
        setSelectedAge,
        selectedIds,
        setSelectedIds,
        activeRecipeId,
        setActiveRecipeId,
        isDarkMode,
        setIsDarkMode,
        allItems,
        selectedItems,
        guideline,
        grouped,
        coreChecks,
        completedCoreCount,
        safetyWarnings,
        doubleEvaluations,
        matchedRecipes,
        activeRecipe,
        toggleItem,
        applyRecipeIngredients,
        resetIngredients,
    };
}
