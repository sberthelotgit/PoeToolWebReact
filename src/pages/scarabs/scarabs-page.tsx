import { useQuery } from '@tanstack/react-query';
import { getScarabs } from '../../shared/api/scarab-api';
import { useScarabStore } from '../../shared/hooks/use-scarab-store';
import { selectedLeague } from '../../shared/store/league-slice';
import { useAppSelector } from '../../shared/store/store';
import { ScarabEstimate } from './componennts/scarab-estimate';
import { ScarabForm } from './componennts/scarab-form';
import { ScarabList } from './componennts/scarab-list';
import { ScarabRegex } from "./componennts/scarab-regex";
import "./scarab-page.scss";

export function ScarabsPage() {
    const league = useAppSelector(selectedLeague);

    const query = useQuery({
        queryKey: ['scarab', league],
        queryFn: () => getScarabs(league!),
        enabled: !!league,
    });

    const store = useScarabStore(query.data);

    return <div className="scarab-list-container">
        <ScarabForm
            min={store.min}
            max={store.max}
            minSlider={store.minSlider}
            maxSlider={store.maxSlider}
            maxStep={store.steps.length - 1}
            steps={store.steps}
            onMinChange={store.handleMinChange}
            onMaxChange={store.handleMaxChange}
            onSliderChange={store.handleSliderChange}
            onSelect={store.select}
            onReset={store.reset}
        />
        <ScarabEstimate
            expectedRecipeReturn={store.expectedRecipeReturn}
            expectedCurrentProfit={store.expectedCurrentProfit}
        />
        <ScarabRegex
            regex={store.selectionRegex}
            onCopy={store.copyRegex}
        />
        <ScarabList
            scarabs={store.scarabs}
            isPending={query.isLoading}
            selections={store.selections}
            onToggle={store.toggleSelection}
        />
    </div >
}
