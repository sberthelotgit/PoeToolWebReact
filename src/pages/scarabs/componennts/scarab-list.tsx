import { Checkbox, LinearProgress, List, ListItem, ListItemButton } from "@mui/material";
import type { Scarab } from "../../../shared/models/scarabs";

export const ScarabList: React.FC<{ scarabs?: Scarab[], isPending: boolean }> = ({ scarabs, isPending }) => {

    if (isPending) return <LinearProgress />;
    return (<List className="scarab-list-items" disablePadding>
        {scarabs?.map(scarab => {
            const labelId = `checkbox-list-label-${scarab.id}`;
            return (
                <ListItem disablePadding key={scarab.id} className="scarab-list-item " >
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
                            inputProps={{ 'aria-labelledby': labelId }}
                        />
                    </ListItemButton>
                </ListItem>
            )
        })}
    </List>)

}