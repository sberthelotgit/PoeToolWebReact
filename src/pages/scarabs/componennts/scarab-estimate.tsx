import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import WarningIcon from '@mui/icons-material/Warning';
import { Accordion, AccordionDetails, AccordionSummary, Icon } from '@mui/material';
import { useMemo } from 'react';
import type { ScarabVM } from '../../../shared/api/scarab-api';
import { scarabRarityData } from '../../../shared/models/scarabs/scarab-rarity-data';

export interface IScarabEstimateProps {
    scarabs: ScarabVM[];
    maxValue: number;
}


export function ScarabEstimate({ scarabs, maxValue }: IScarabEstimateProps) {
    const recipeReturn = useMemo(() => {
        const totalValue = scarabs.reduce((sum, scarab) => {
            const scarabRarity = scarabRarityData[scarab.rarity];
            return sum + scarab.value * (scarabRarity.weightNormalized / scarabRarity.count);
        }, 0);
        return Math.round(totalValue * 100) / 100;
    }, [scarabs]);

    const expectedCurrentProfit = useMemo(() =>
        Math.round((recipeReturn - (maxValue ?? 0) * 3) * 100) / 100
        , [recipeReturn, maxValue]);

    return (<Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            Estimation (Experimental)
        </AccordionSummary>
        <AccordionDetails>
            <div className="estimate-rows">
                <div className="estimate-row">
                    <Icon><WarningIcon /></Icon>
                    Profit estimates are based on previous community experimentation
                </div>
                <div className="estimate-row">
                    Return per scarab recipe: {recipeReturn}
                    <img
                        className="chaos-icon"
                        src="https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lSZXJvbGxSYXJlIiwic2NhbGUiOjF9XQ/46a2347805/CurrencyRerollRare.png"
                        alt="chaos"
                    />
                </div>
                <div className="estimate-row">
                    Expected profit for current max value:
                    {expectedCurrentProfit}
                    <img
                        className="chaos-icon"
                        src="https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ3VycmVuY3kvQ3VycmVuY3lSZXJvbGxSYXJlIiwic2NhbGUiOjF9XQ/46a2347805/CurrencyRerollRare.png"
                        alt="chaos"
                    />
                </div>
            </div>
        </AccordionDetails>
    </Accordion>)
}