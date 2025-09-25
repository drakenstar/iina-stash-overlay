// ui/OverlayOrchestrator.tsx
import React from 'react';
import { useSceneQuery } from './data/useSceneQuery';
import { useConfig } from './config/ConfigContext';
import { preloadImages } from './data/preloadImages';
import { SceneView } from './SceneView';
import { useAuthenticatedUrl } from './hooks/useAuthenticatedUrl';

type Props = {
    fileUrl: string;
    showMs?: number;
};

export function OverlayOrchestrator({ fileUrl, showMs = 5000 }: Props) {
    const { data: scene } = useSceneQuery(fileUrl);
    const auth = useAuthenticatedUrl();
    const [visible, setVisible] = React.useState(false);

    React.useEffect(() => {
        setVisible(false);
    }, [fileUrl]);

    // fetch -> preload imgs -> show -> hide after N ms
    React.useEffect(() => {
        if (!scene || !fileUrl) return;

        const controller = new AbortController();

        const urls: string[] = [
            scene.paths?.screenshot,
            scene.paths?.preview,
            ...(scene.performers?.map((p) => p.image_path).filter(Boolean) ??
                []),
        ]
            .filter(Boolean)
            .map(auth);

        (async () => {
            await preloadImages(urls, controller.signal);
            if (controller.signal.aborted) return;

            setVisible(true);
            const t = setTimeout(() => setVisible(false), showMs);
            const cleanup = () => clearTimeout(t);
            controller.signal.addEventListener('abort', cleanup, {
                once: true,
            });
        })();

        return () => controller.abort();
    }, [scene, fileUrl, auth, showMs]);

    if (!scene) return null;

    return (
        <div className={`overlay-fade ${visible ? 'is-visible' : ''}`}>
            <SceneView scene={scene} />
        </div>
    );
}
