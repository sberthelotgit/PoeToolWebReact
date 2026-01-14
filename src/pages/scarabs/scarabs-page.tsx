import { useQuery } from '@tanstack/react-query';
import { getScarabs } from '../../shared/api/scarab-api';
import { ScarabEstimate } from './componennts/scarab-estimate';
import { ScarabForm } from './componennts/scarab-form';
import { ScarabList } from './componennts/scarab-list';
import { ScarabRegex } from "./componennts/scarab-regex";
import "./scarab-page.scss";

export function ScarabsPage() {
    const query = useQuery({ queryKey: ['scarab'], queryFn: getScarabs })

    return <div className="scarab-list-container">
        <ScarabForm></ScarabForm>
        <ScarabEstimate></ScarabEstimate>
        <ScarabRegex></ScarabRegex>
        <ScarabList scarabs={query.data} isPending={query.isLoading}></ScarabList>
    </div >
}
