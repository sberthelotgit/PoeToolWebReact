import { describe, it, expect } from 'vitest';
import { scarabInfos } from './scarab-info-data';

describe('scarabInfos regex uniqueness', () => {
    it('should have each regex match only its own scarab', () => {
        const scarabEntries = Object.entries(scarabInfos);
        const failures: string[] = [];

        for (const [key, scarabInfo] of scarabEntries) {
            const regex = new RegExp(scarabInfo.regex, 'i');
            const matches: string[] = [];

            // Test regex against all scarabs
            for (const [otherKey, otherScarabInfo] of scarabEntries) {
                const combinedText = `${otherScarabInfo.name} ${otherScarabInfo.description} ${otherScarabInfo.flavourText}`;

                if (regex.test(combinedText)) {
                    matches.push(otherKey);
                }
            }

            // The regex should match exactly one scarab (itself)
            if (matches.length !== 1) {
                failures.push(
                    `Scarab "${key}" (regex: "${scarabInfo.regex}") matched ${matches.length} scarabs: ${matches.join(', ')}`,
                );
            } else if (matches[0] !== key) {
                failures.push(
                    `Scarab "${key}" (regex: "${scarabInfo.regex}") matched "${matches[0]}" instead of itself`,
                );
            }
        }

        expect(failures).toEqual([]);
    });

    it('should have all scarabs with non-empty regex values', () => {
        const scarabEntries = Object.entries(scarabInfos);
        const emptyRegex = scarabEntries.filter(
            ([, info]) => !info.regex || info.regex.trim() === '',
        );

        expect(emptyRegex).toEqual([]);
    });
});
