import { scarabInfos, type ScarabInfo } from "../models/scarab-info-data";
import { type Scarab } from "../models/scarabs";

export type ScarabVM = Scarab & ScarabInfo;


const scarabEndpoint = 'https://sbpoetool-f7d2gyb3enf3g8cf.canadacentral-01.azurewebsites.net/scarab'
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