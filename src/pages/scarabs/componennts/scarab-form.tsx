import { Button, Card, CardActions, CardContent, CardHeader, Slider, TextField } from "@mui/material";

interface ScarabFormProps {
    min: number;
    max: number;
    minSlider: number;
    maxSlider: number;
    maxStep: number;
    steps: number[];
    onMinChange: (value: number) => void;
    onMaxChange: (value: number) => void;
    onSliderChange: (event: unknown, value: number | number[]) => void;
    onSelect: () => void;
    onReset: () => void;
}

export function ScarabForm({ min, max, minSlider, maxSlider, maxStep, steps, onMinChange, onMaxChange, onSliderChange, onSelect, onReset }: ScarabFormProps) {
    const formatLabel = (value: number) => steps[value]?.toString() ?? '';

    return (<Card variant="outlined" className='range-form-container' >
        <CardHeader title="Auto selection" />
        <CardContent className="range-form">
            <TextField
                type="number"
                label="Min value"
                variant="outlined"
                value={min}
                onChange={(e) => onMinChange(Number(e.target.value))}
            />
            <Slider
                value={[minSlider, maxSlider]}
                min={0}
                max={maxStep}
                onChange={onSliderChange}
                valueLabelDisplay="auto"
                valueLabelFormat={formatLabel}
            />
            <TextField
                type="number"
                label="Max value"
                variant="outlined"
                value={max}
                onChange={(e) => onMaxChange(Number(e.target.value))}
            />
        </CardContent>
        <CardActions sx={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
            <Button variant="contained" color="secondary" onClick={onReset}>Reset</Button>
            <Button variant="contained" onClick={onSelect}>Select</Button>
        </CardActions>
    </Card>)
}