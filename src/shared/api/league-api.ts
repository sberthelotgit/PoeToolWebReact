import type { League } from '../models/league';

const leagueEndpoint = 'https://sbpoetool-f7d2gyb3enf3g8cf.canadacentral-01.azurewebsites.net/league';

export function getLeagues(): Promise<League[]> {
    return fetch(leagueEndpoint).then(res => res.json());
}
