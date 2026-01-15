import { useQuery } from '@tanstack/react-query';
import React, { useMemo, useState } from 'react';
import { getScarabs, type ScarabVM } from '../../shared/api/scarab-api';
import { ScarabEstimate } from './componennts/scarab-estimate';
import { ScarabForm } from './componennts/scarab-form';
import { ScarabList } from './componennts/scarab-list';
import { ScarabRegex } from "./componennts/scarab-regex";
import "./scarab-page.scss";

export interface ScarabForm {
    min: number,
    max: number,
}

const defaultSteps = Array.from({ length: 20 }, (_, i) => i / 10);

export const ScarabsPage: React.FC = () => {
    const query = useQuery({ queryKey: ['scarab'], queryFn: getScarabs })
    const [form, setForm] = useState<ScarabForm>({ min: 0, max: 1000 })
    const steps = useMemo(() => {
        return calcStep(query.data || []);
    }, [query.data]);
    const handleMinMaxChange = (value: number[]) => {
        setForm({ min: value[0], max: value[1] });
    }
    return <div className="scarab-list-container">
        {steps && <ScarabForm steps={steps} min={form.min} max={form.max} onChange={handleMinMaxChange}></ScarabForm>}
        <ScarabEstimate></ScarabEstimate>
        <ScarabRegex></ScarabRegex>
        <ScarabList scarabs={query.data} isPending={query.isLoading}></ScarabList>
    </div >
}

export default ScarabsPage;

const calcStep = (scarabs: ScarabVM[]) => {
    // Step for 1 to 2 with 0.1 increments
    let steps = defaultSteps;
    const values = scarabs.map((s) => s.value);

    const max = Math.ceil(Math.max(...values));

    if (max > 2) {
        // Step for 2 to 10 with 0.5 increments
        steps = steps.concat(
            Array.from({ length: ((max < 10 ? max : 10) - 2) * 2 }, (_, i) => 2 + i / 2),
        );
    }
    if (max > 10) {
        // Step for 10 to 50 with 1 increments
        steps = steps.concat(
            Array.from({ length: (max < 50 ? max : 50) - 10 }, (_, i) => 10 + i),
        );
    }
    if (max > 50) {
        // Step for 50 to 100 with 5 increments
        steps = steps.concat(
            Array.from({ length: (max < 100 ? max : 100) / 5 }, (_, i) => 50 + i * 5),
        );
    }
    if (max > 100) {
        // Step for 100 to max with 10 increments
        steps = steps.concat(Array.from({ length: (max - 100) / 10 }, (_, i) => 100 + i * 10));
    }
    return steps;
}
