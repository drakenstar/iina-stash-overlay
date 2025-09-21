import { useSceneQuery } from './data/useSceneQuery';
import { SceneView } from './SceneView';

type Props = { fileUrl: string | null };
export function SceneContainer({ fileUrl }: Props) {
    const { data, loading, error } = useSceneQuery(fileUrl);

    if (!fileUrl) return <div>Waiting for file…</div>;
    if (loading) return <div>Loading…</div>;
    if (error) return <div style={{ color: 'tomato' }}>{String(error)}</div>;
    if (!data) return <div>No scene found.</div>;
    return <SceneView scene={data} />;
}
