import { useCallback } from 'react';
import { useConfig } from './config/ConfigContext';
import { SceneInfo } from './data/stashClient';

function useAuthenticatedURL() {
    const { apiKey } = useConfig();

    return useCallback(
        (url: string) => {
            try {
                const u = new URL(url);
                u.searchParams.set('apikey', apiKey);
                return u.toString();
            } catch {
                return url;
            }
        },
        [apiKey]
    );
}

type Props = {
    scene: SceneInfo;
};

export function SceneView({ scene }: Props) {
    const authenticateURL = useAuthenticatedURL();
    return (
        <div className="scene">
            <div className="cover">
                <img src={authenticateURL(scene.paths.screenshot)} />
            </div>
            <div className="scene-details">
                <h1 id={scene.id}>{scene.title}</h1>
                <div className="meta">
                    {scene.studio && (
                        <span className="studio">{scene.studio.name}</span>
                    )}
                    {scene.studio && scene.date && (
                        <span className="sep">•</span>
                    )}
                    {scene.date && <span className="date">{scene.date}</span>}
                </div>
                {scene.tags && (
                    <div className="tags">
                        {scene.tags.map((tag) => (
                            <div className="tag" key={tag.id}>
                                {tag.name}
                            </div>
                        ))}
                    </div>
                )}
                {scene.details && (
                    <div className="details">{scene.details}</div>
                )}
            </div>
        </div>
    );
}
