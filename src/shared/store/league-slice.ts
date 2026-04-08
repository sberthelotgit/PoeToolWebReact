import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { League } from '../models/league';

interface LeagueState {
    leagues: League[];
    selectedLeague: string | null;
}

const initialState: LeagueState = {
    leagues: [],
    selectedLeague: null,
};

export const leagueSlice = createSlice({
    name: 'league',
    initialState,
    reducers: {
        setLeagues(state, action: PayloadAction<League[]>) {
            state.leagues = action.payload;
            if (!state.selectedLeague && action.payload.length > 0) {
                state.selectedLeague = action.payload[0].name;
            }
        },
        selectLeague(state, action: PayloadAction<string>) {
            state.selectedLeague = action.payload;
        },
    },
});

export const { setLeagues, selectLeague } = leagueSlice.actions;

export const selectedLeague = (state: { league: LeagueState }) => state.league.selectedLeague;
export const leagues = (state: { league: LeagueState }) => state.league.leagues;
