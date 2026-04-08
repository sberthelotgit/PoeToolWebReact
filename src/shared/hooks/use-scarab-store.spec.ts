// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Scarab } from '../models/scarabs';
import { useScarabStore } from './use-scarab-store';

const makeScarab = (name: string, value: number): Scarab => ({
    id: name,
    name,
    value,
    updatedOn: '2026-01-01',
});

// Use real scarab names that exist in scarabInfos
const ABYSS = 'abyss-scarab';
const AMBUSH = 'ambush-scarab';
const BREACH = 'breach-scarab';

describe('useScarabStore', () => {
    beforeEach(() => {
        vi.restoreAllMocks();
    });

    it('should return empty scarabs when apiScarabs is undefined', () => {
        const { result } = renderHook(() => useScarabStore(undefined));
        expect(result.current.scarabs).toEqual([]);
    });

    it('should filter out scarabs not in scarabInfos', () => {
        const apiScarabs = [
            makeScarab(ABYSS, 1.5),
            makeScarab('nonexistent-scarab', 2.0),
        ];
        const { result } = renderHook(() => useScarabStore(apiScarabs));
        expect(result.current.scarabs).toHaveLength(1);
        expect(result.current.scarabs[0].name).toBe('Abyss Scarab');
    });

    it('should merge API data with ScarabInfo (beautifyScarab)', () => {
        const apiScarabs = [makeScarab(ABYSS, 1.234)];
        const { result } = renderHook(() => useScarabStore(apiScarabs));
        const scarab = result.current.scarabs[0];

        expect(scarab.value).toBe(1.23); // rounded to 2 decimals
        expect(scarab.id).toBe(ABYSS);
        expect(scarab.regex).toBeDefined();
        expect(scarab.icon).toBeDefined();
        expect(scarab.rarity).toBeDefined();
    });

    it('should initialize with default form values', () => {
        const { result } = renderHook(() => useScarabStore(undefined));
        expect(result.current.min).toBe(0);
        expect(result.current.max).toBe(1);
        expect(result.current.minSlider).toBe(0);
        expect(result.current.selections).toEqual([]);
    });

    it('should generate empty regex when no selections', () => {
        const { result } = renderHook(() => useScarabStore(undefined));
        expect(result.current.selectionRegex).toBe('""');
    });

    describe('select', () => {
        it('should select scarabs within min/max range', () => {
            const apiScarabs = [
                makeScarab(ABYSS, 0.5),
                makeScarab(AMBUSH, 1.5),
                makeScarab(BREACH, 5.0),
            ];
            const { result } = renderHook(() => useScarabStore(apiScarabs));

            // Default max is 1, so only ABYSS (0.5) should be selected
            act(() => result.current.select());
            expect(result.current.selections).toHaveLength(1);
            expect(result.current.selections[0].id).toBe(ABYSS);
        });

        it('should select scarabs after changing max', () => {
            const apiScarabs = [
                makeScarab(ABYSS, 0.5),
                makeScarab(AMBUSH, 1.5),
                makeScarab(BREACH, 5.0),
            ];
            const { result } = renderHook(() => useScarabStore(apiScarabs));

            act(() => result.current.handleMaxChange(2));
            act(() => result.current.select());
            expect(result.current.selections).toHaveLength(2);
        });
    });

    describe('reset', () => {
        it('should clear all selections', () => {
            const apiScarabs = [makeScarab(ABYSS, 0.5)];
            const { result } = renderHook(() => useScarabStore(apiScarabs));

            act(() => result.current.select());
            expect(result.current.selections).toHaveLength(1);

            act(() => result.current.reset());
            expect(result.current.selections).toEqual([]);
        });
    });

    describe('toggleSelection', () => {
        it('should add a scarab to selections', () => {
            const apiScarabs = [makeScarab(ABYSS, 0.5)];
            const { result } = renderHook(() => useScarabStore(apiScarabs));

            act(() => result.current.toggleSelection(result.current.scarabs[0]));
            expect(result.current.selections).toHaveLength(1);
        });

        it('should remove a scarab if already selected', () => {
            const apiScarabs = [makeScarab(ABYSS, 0.5)];
            const { result } = renderHook(() => useScarabStore(apiScarabs));

            act(() => result.current.toggleSelection(result.current.scarabs[0]));
            expect(result.current.selections).toHaveLength(1);

            act(() => result.current.toggleSelection(result.current.scarabs[0]));
            expect(result.current.selections).toHaveLength(0);
        });
    });

    describe('selectionRegex', () => {
        it('should join selected scarab regexes with pipe', () => {
            const apiScarabs = [
                makeScarab(ABYSS, 0.5),
                makeScarab(AMBUSH, 0.8),
            ];
            const { result } = renderHook(() => useScarabStore(apiScarabs));

            act(() => {
                result.current.toggleSelection(result.current.scarabs[0]);
            });
            act(() => {
                result.current.toggleSelection(result.current.scarabs[1]);
            });

            const regex = result.current.selectionRegex;
            expect(regex.startsWith('"')).toBe(true);
            expect(regex.endsWith('"')).toBe(true);
            expect(regex).toContain('|');
        });
    });

    describe('handleMinChange', () => {
        it('should update min and minSlider', () => {
            const apiScarabs = [makeScarab(ABYSS, 0.5)];
            const { result } = renderHook(() => useScarabStore(apiScarabs));

            act(() => result.current.handleMinChange(0.5));
            expect(result.current.min).toBe(0.5);
            expect(result.current.minSlider).toBeGreaterThanOrEqual(0);
        });
    });

    describe('handleMaxChange', () => {
        it('should update max and maxSlider', () => {
            const apiScarabs = [makeScarab(ABYSS, 0.5)];
            const { result } = renderHook(() => useScarabStore(apiScarabs));

            act(() => result.current.handleMaxChange(1.5));
            expect(result.current.max).toBe(1.5);
            expect(result.current.maxSlider).toBeGreaterThan(0);
        });
    });

    describe('handleSliderChange', () => {
        it('should update min/max from slider indices', () => {
            const apiScarabs = [makeScarab(ABYSS, 0.5)];
            const { result } = renderHook(() => useScarabStore(apiScarabs));

            act(() => result.current.handleSliderChange(null, [2, 8]));
            expect(result.current.minSlider).toBe(2);
            expect(result.current.maxSlider).toBe(8);
            expect(result.current.min).toBe(result.current.steps[2]);
            expect(result.current.max).toBe(result.current.steps[8]);
        });

        it('should ignore non-array values', () => {
            const apiScarabs = [makeScarab(ABYSS, 0.5)];
            const { result } = renderHook(() => useScarabStore(apiScarabs));

            const prevMin = result.current.min;
            act(() => result.current.handleSliderChange(null, 5));
            expect(result.current.min).toBe(prevMin);
        });
    });

    describe('expectedRecipeReturn', () => {
        it('should calculate weighted return from scarabs', () => {
            const apiScarabs = [
                makeScarab(ABYSS, 1.0),  // Common
                makeScarab(AMBUSH, 2.0), // Common
            ];
            const { result } = renderHook(() => useScarabStore(apiScarabs));
            expect(result.current.expectedRecipeReturn).toBeGreaterThan(0);
            expect(typeof result.current.expectedRecipeReturn).toBe('number');
        });

        it('should return 0 for empty scarabs', () => {
            const { result } = renderHook(() => useScarabStore(undefined));
            expect(result.current.expectedRecipeReturn).toBe(0);
        });
    });

    describe('expectedCurrentProfit', () => {
        it('should be expectedRecipeReturn minus max*3', () => {
            const apiScarabs = [makeScarab(ABYSS, 1.0)];
            const { result } = renderHook(() => useScarabStore(apiScarabs));

            // With default max=1: profit = return - 1*3
            const expectedProfit = Math.round((result.current.expectedRecipeReturn - 1 * 3) * 100) / 100;
            expect(result.current.expectedCurrentProfit).toBe(expectedProfit);
        });
    });

    describe('copyRegex', () => {
        it('should write selectionRegex to clipboard', async () => {
            const writeText = vi.fn().mockResolvedValue(undefined);
            Object.assign(navigator, { clipboard: { writeText } });

            const apiScarabs = [makeScarab(ABYSS, 0.5)];
            const { result } = renderHook(() => useScarabStore(apiScarabs));

            act(() => result.current.toggleSelection(result.current.scarabs[0]));

            await act(() => result.current.copyRegex());
            expect(writeText).toHaveBeenCalledWith(result.current.selectionRegex);
        });
    });

    describe('steps calculation', () => {
        it('should have default steps for small values', () => {
            const apiScarabs = [makeScarab(ABYSS, 0.5)];
            const { result } = renderHook(() => useScarabStore(apiScarabs));
            expect(result.current.steps.length).toBeGreaterThanOrEqual(20);
        });

        it('should extend steps for larger values', () => {
            const apiScarabs = [makeScarab(ABYSS, 50)];
            const { result } = renderHook(() => useScarabStore(apiScarabs));
            expect(result.current.steps.length).toBeGreaterThan(20);
            expect(result.current.steps[result.current.steps.length - 1]).toBeGreaterThanOrEqual(40);
        });
    });
});
