import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import WarningIcon from '@mui/icons-material/Warning';
import { Accordion, AccordionDetails, AccordionSummary, Icon } from "@mui/material";

interface ScarabEstimateProps {
    expectedRecipeReturn: number;
    expectedCurrentProfit: number;
}

export function ScarabEstimate({ expectedRecipeReturn, expectedCurrentProfit }: ScarabEstimateProps) {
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
                    Return per scarab recipe: {expectedRecipeReturn}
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