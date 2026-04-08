import { useQuery } from '@tanstack/react-query';
import { getScarabs } from '../../shared/api/scarab-api';
import { selectedLeague as selectedLeagueSelector } from '../../shared/store/league-slice';
import { useAppSelector } from '../../shared/store/store';
import { ScarabEstimate } from './componennts/scarab-estimate';
import { ScarabForm } from './componennts/scarab-form';
import { ScarabList } from './componennts/scarab-list';
import { ScarabRegex } from "./componennts/scarab-regex";
import "./scarab-page.scss";

export function ScarabsPage() {
    const selectedLeague = useAppSelector(selectedLeagueSelector);

    const query = useQuery({
        queryKey: ['scarab', selectedLeague],
        queryFn: () => getScarabs(selectedLeague!),
        enabled: !!selectedLeague,
    });

    return <div className="scarab-list-container">
        <ScarabForm></ScarabForm>
        <ScarabEstimate></ScarabEstimate>
        <ScarabRegex></ScarabRegex>
        <ScarabList scarabs={query.data} isPending={query.isLoading}></ScarabList>
    </div >
}
