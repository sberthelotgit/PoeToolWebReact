import { Checkbox, LinearProgress, List, ListItem, ListItemButton } from "@mui/material";
import type { ScarabVM } from "../../../shared/models/scarab-vm";

export const ScarabList: React.FC<{
    scarabs: ScarabVM[];
    isPending: boolean;
    selections: ScarabVM[];
    onToggle: (scarab: ScarabVM) => void;
}> = ({ scarabs, isPending, selections, onToggle }) => {

    if (isPending) return <LinearProgress />;
    return (<List className="scarab-list-items" disablePadding>
        {scarabs.map(scarab => {
            const labelId = `checkbox-list-label-${scarab.id}`;
            const isChecked = selections.some((s) => s.id === scarab.id);
            return (
                <ListItem disablePadding key={scarab.id} className="scarab-list-item" >
                    <ListItemButton onClick={() => onToggle(scarab)}>
                        <img src={scarab.icon} alt={scarab.name} style={{ width: 40, height: 40, marginRight: 8 }} />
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
                            checked={isChecked}
                            tabIndex={-1}
                            disableRipple
                            inputProps={{ 'aria-labelledby': labelId }}
                        />
                    </ListItemButton>
                </ListItem>
            )
        })}
    </List>)
}