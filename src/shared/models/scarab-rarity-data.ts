export type ScarabRarity = 'Common' | 'Uncommon' | 'Rare' | 'Mythic' | 'Extreme';

export interface RarityData {
  count: number;
  weightNormalized: number;
}

export const scarabRarityData: Record<ScarabRarity, RarityData> = {
  ['Common']: {
    count: 29,
    weightNormalized: 0.5,
  },
  ['Uncommon']: {
    count: 26,
    weightNormalized: 0.32,
  },
  ['Rare']: {
    count: 30,
    weightNormalized: 0.166,
  },
  ['Mythic']: {
    count: 23,
    weightNormalized: 0.015,
  },
  ['Extreme']: {
    count: 1,
    weightNormalized: 0.00005,
  },
};
