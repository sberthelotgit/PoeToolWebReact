import { Button, Card, CardActions, CardContent, CardHeader, Slider, TextField } from "@mui/material";
import { useEffect, useState, type ChangeEvent, type FC } from "react";

export interface ScarabFormProps {
    steps: number[];
    min: number;
    max: number;
    onChange?: (value: number[]) => void;
    onApply?: () => void;
    onReset?: () => void;
}

export const ScarabForm: FC<ScarabFormProps> = ({ steps, min, max, onChange, onApply, onReset }) => {
    useEffect(() => {
        setMinMaxStep([steps.findIndex(value => value > min) - 1, steps.findIndex(value => value >= max)])
    }, [steps, min, max])
    const [minMaxStep, setMinMaxStep] = useState([steps[0], steps[steps.length - 1]]);


    const handleStepChanged = (value: number[]) => {
        onChange && onChange([steps[value[0]], steps[value[1]]]);
    }

    const formatStepValue = (value: number) => {
        return steps[value];
    }


    function handleMaxChanged({ target: { value } }: ChangeEvent<HTMLInputElement>): void {
        onChange && onChange([min, Number(value)]);
    }

    function handleMinChanged({ target: { value } }: ChangeEvent<HTMLInputElement>): void {
        onChange && onChange([Number(value), max]);
    }

    return (<Card variant="outlined" className='range-form-container' >
        <CardHeader title="Auto selection" />
        <CardContent className="range-form">
            <TextField type="number" label="Min value" variant="outlined" value={min} onChange={handleMinChanged} />
            <Slider
                valueLabelFormat={formatStepValue} valueLabelDisplay="auto" step={1} value={minMaxStep} onChange={(_, value) => setMinMaxStep(value)} onChangeCommitted={(_, value) => handleStepChanged(value)} />
            <TextField type="number" label="Max value" variant="outlined" value={max} onChange={handleMaxChanged} />
        </CardContent>
        <CardActions sx={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
            <Button variant="contained" color="secondary" onClick={onReset}>Reset</Button>
            <Button variant="contained" onClick={onApply}>Apply</Button>
        </CardActions>
    </Card>)
}