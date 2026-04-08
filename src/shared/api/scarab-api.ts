import type { Scarab } from "../models/scarabs";

const scarabEndpoint = 'https://sbpoetool-f7d2gyb3enf3g8cf.canadacentral-01.azurewebsites.net/scarab'
export function getScarabs(league: string): Promise<Scarab[]> {
    return fetch(`${scarabEndpoint}?league=${league}`).then(res => res.json());
}