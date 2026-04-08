import { useCallback, useEffect, useMemo, useState } from 'react';
import { scarabInfos } from '../models/scarab-info-data';
import { type ScarabRarity, scarabRarityData } from '../models/scarab-rarity-data';
import type { ScarabVM } from '../models/scarab-vm';
import type { Scarab } from '../models/scarabs';

const defaultSteps = Array.from({ length: 20 }, (_, i) => i / 10);

function calculateSteps(scarabs: ScarabVM[]): number[] {
    let steps = [...defaultSteps];
    const values = scarabs.map((s) => s.value);
    const max = Math.ceil(Math.max(...values));

    if (max > 2) {
        steps = steps.concat(
            Array.from({ length: ((max < 10 ? max : 10) - 2) * 2 }, (_, i) => 2 + i / 2),
        );
    }
    if (max > 10) {
        steps = steps.concat(
            Array.from({ length: (max < 50 ? max : 50) - 10 }, (_, i) => 10 + i),
        );
    }
    if (max > 50) {
        steps = steps.concat(
            Array.from({ length: (max < 100 ? max : 100) / 5 }, (_, i) => 50 + i * 5),
        );
    }
    if (max > 100) {
        steps = steps.concat(Array.from({ length: (max - 100) / 10 }, (_, i) => 100 + i * 10));
    }
    return steps;
}

function beautifyScarab(scarab: Scarab): ScarabVM {
    const value = Math.round(scarab.value * 100) / 100;
    return {
        ...scarab,
        ...scarabInfos[scarab.name],
        value,
    };
}

export function useScarabStore(apiScarabs: Scarab[] | undefined) {
    const [selections, setSelections] = useState<ScarabVM[]>([]);
    const [min, setMin] = useState(0);
    const [max, setMax] = useState(1);
    const [minSlider, setMinSlider] = useState(0);
    const [maxSlider, setMaxSlider] = useState(10);

    const scarabs = useMemo(() => {
        if (!apiScarabs) return [];
        return apiScarabs
            .filter((s) => !!scarabInfos[s.name])
            .map(beautifyScarab);
    }, [apiScarabs]);

    const steps = useMemo(() => calculateSteps(scarabs), [scarabs]);

    // Reset form defaults when steps change
    useEffect(() => {
        setMin(0);
        setMax(1);
        setMinSlider(0);
        setMaxSlider(Math.min(10, steps.length - 1));
    }, [steps]);

    const expectedRecipeReturn = useMemo(() => {
        const totalValue = scarabs.reduce((sum, scarab) => {
            const rarity = scarabRarityData[scarab.rarity as ScarabRarity];
            return sum + scarab.value * (rarity.weightNormalized / rarity.count);
        }, 0);
        return Math.round(totalValue * 100) / 100;
    }, [scarabs]);

    const expectedCurrentProfit = useMemo(() => {
        return Math.round((expectedRecipeReturn - max * 3) * 100) / 100;
    }, [expectedRecipeReturn, max]);

    const selectionRegex = useMemo(() => {
        return `"${selections.map((s) => s.regex).join('|')}"`;
    }, [selections]);

    const handleMinChange = useCallback((value: number) => {
        setMin(value);
        const idx = steps.findIndex((step) => step > value) - 1;
        setMinSlider(Math.max(0, idx));
    }, [steps]);

    const handleMaxChange = useCallback((value: number) => {
        setMax(value);
        const idx = steps.findIndex((step) => step > value);
        setMaxSlider(idx === -1 ? steps.length - 1 : idx);
    }, [steps]);

    const handleSliderChange = useCallback((_: unknown, value: number | number[]) => {
        if (!Array.isArray(value)) return;
        const [newMinSlider, newMaxSlider] = value;
        setMinSlider(newMinSlider);
        setMaxSlider(newMaxSlider);
        setMin(steps[newMinSlider] ?? 0);
        setMax(steps[newMaxSlider] ?? 0);
    }, [steps]);

    const toggleSelection = useCallback((scarab: ScarabVM) => {
        setSelections((prev) => {
            const exists = prev.some((s) => s.id === scarab.id);
            return exists ? prev.filter((s) => s.id !== scarab.id) : [...prev, scarab];
        });
    }, []);

    const select = useCallback(() => {
        const filtered = scarabs.filter(
            (scarab) => min <= scarab.value && scarab.value <= max,
        );
        setSelections(filtered);
    }, [scarabs, min, max]);

    const reset = useCallback(() => {
        setSelections([]);
    }, []);

    const copyRegex = useCallback(async () => {
        await navigator.clipboard.writeText(selectionRegex);
    }, [selectionRegex]);

    return {
        scarabs,
        selections,
        min,
        max,
        minSlider,
        maxSlider,
        steps,
        selectionRegex,
        expectedRecipeReturn,
        expectedCurrentProfit,
        handleMinChange,
        handleMaxChange,
        handleSliderChange,
        toggleSelection,
        select,
        reset,
        copyRegex,
    };
}
