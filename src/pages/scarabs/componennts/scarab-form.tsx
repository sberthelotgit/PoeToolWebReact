import { Button, Card, CardActions, CardContent, CardHeader, Slider, TextField } from "@mui/material"

export function ScarabForm() {
    return (<Card variant="outlined" className='range-form-container' >
        <CardHeader title="Auto selection" />
        <CardContent className="range-form">
            <TextField type="number" label="Min value" variant="outlined" value={0} />
            <Slider value={[0, 1000]} />
            <TextField type="number" label="Max value" variant="outlined" value={1000} />
        </CardContent>
        <CardActions sx={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
            <Button variant="contained" color="secondary">Reset</Button>
            <Button variant="contained">Apply</Button>
        </CardActions>
    </Card>)
}