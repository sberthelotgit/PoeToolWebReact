import { scarabInfos, type ScarabInfo } from '../models/scarabs/scarab-info-data';
import { type Scarab } from '../models/scarabs/scarabs';

export type ScarabVM = Scarab & ScarabInfo;


const scarabEndpoint = 'http://192.168.2.63:5266/scarab'
export function getScarabs(): Promise<ScarabVM[]> {
    return fetch(scarabEndpoint).then(res => res.json()).then(scarabs => scarabs.map(beautifyScarab));
}

function beautifyScarab(scarab: Scarab): ScarabVM {
    const value = Math.round(scarab.value * 100) / 100;
    return {
        ...scarab,
        ...scarabInfos[scarab.name],
        value,
    };
}