import { Checkbox, LinearProgress, List, ListItem, ListItemButton } from '@mui/material';
import type { ScarabVM } from '../../../shared/api/scarab-api';
import type { Selection } from '../../../shared/models/selection';

interface IScarabListProps {
    scarabs?: ScarabVM[];
    isPending: boolean;
    selection: Selection<ScarabVM>;
    onScarabClick?: (scarab: ScarabVM) => void;
}

export const ScarabList: React.FC<IScarabListProps> = ({ scarabs, isPending, selection, onScarabClick }) => {
    if (isPending) return <LinearProgress />;
    return (<List className="scarab-list-items" disablePadding>
        {scarabs?.map(scarab => {
            const labelId = `checkbox-list-label-${scarab.id}`;
            return (
                <ListItem disablePadding key={scarab.id} className="scarab-list-item " onClick={() => onScarabClick && onScarabClick(scarab)}>
                    <ListItemButton >
                        <div id={labelId} className="scarab-list-item-text">
                            <span>
                                {scarab.name} : {scarab.value}
                            </span>
                            <img
                                className="chaos-icon"
                                src="https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lSZXJvbGxSYXJlIiwic2NhbGUiOjF9XQ/46a2347805/CurrencyRerollRare.png"
                                alt="chaos"
                            />
                        </div>
                        <Checkbox
                            edge="end"
                            tabIndex={-1}
                            disableRipple
                            checked={selection[scarab.id] !== undefined}
                            inputProps={{ 'aria-labelledby': labelId }}
                        />
                    </ListItemButton>
                </ListItem>
            )
        })}
    </List>)

}