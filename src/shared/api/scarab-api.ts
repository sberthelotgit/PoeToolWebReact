import type { Scarab } from "../models/scarabs";

const scarabEndpoint = 'https://sbpoetool-f7d2gyb3enf3g8cf.canadacentral-01.azurewebsites.net/scarab'
export function getScarabs(): Promise<Scarab[]> {
    return fetch(scarabEndpoint).then(res => res.json());
}