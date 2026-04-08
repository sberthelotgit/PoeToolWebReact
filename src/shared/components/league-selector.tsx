import { FormControl, MenuItem, Select, type SelectChangeEvent } from '@mui/material';
import { leagues as leaguesSelector, selectLeague, selectedLeague as selectedLeagueSelector } from '../store/league-slice';
import { useAppDispatch, useAppSelector } from '../store/store';

export function LeagueSelector() {
    const dispatch = useAppDispatch();
    const leagues = useAppSelector(leaguesSelector);
    const selectedLeague = useAppSelector(selectedLeagueSelector);

    const handleChange = (event: SelectChangeEvent) => {
        dispatch(selectLeague(event.target.value));
    };

    return (
        <FormControl size="small" sx={{ minWidth: 250 }}>
            <Select
                value={selectedLeague ?? ''}
                onChange={handleChange}
                displayEmpty
                sx={{
                    color: 'primary.main',
                    '.MuiOutlinedInput-notchedOutline': {
                        borderColor: 'primary.400',
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'primary.main',
                    },
                    '.MuiSvgIcon-root': {
                        color: 'primary.main',
                    },
                }}
            >
                {leagues.map((league) => (
                    <MenuItem key={league.name} value={league.name}>
                        {league.displayName}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
}
