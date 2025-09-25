import { useEffect } from 'react';
import { useSceneQuery } from './data/useSceneQuery';
import { SceneView } from './SceneView';
import { MSG_WEB_VIEW_ERROR } from './events';

export function SceneContainer({ fileUrl }: { fileUrl: string }) {
    const { data, loading, error } = useSceneQuery(fileUrl);

    useEffect(() => {
        if (!loading && !data) {
            window.iina.postMessage(MSG_WEB_VIEW_ERROR, {
                error: 'No results found',
                fileUrl,
            });
        }
        if (error) {
            window.iina.postMessage(MSG_WEB_VIEW_ERROR, {
                error,
                fileUrl,
            });
        }
    }, [data, loading, error]);

    // TODO probably we just want to not display an overlay if we can't successfully load anything from useSceneQuery.
    // We're already reporting errors and no reuslts back to the plugin which will log the output.
    if (loading) return <div>Loading…</div>;
    if (error) return <div style={{ color: 'tomato' }}>{String(error)}</div>;
    if (!data) return <div>No scene found.</div>;

    return <SceneView scene={data} />;
}
