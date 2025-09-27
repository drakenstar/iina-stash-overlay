import { useMemo } from 'react';
import { Clapperboard } from 'lucide-react';

import { SceneInfo } from '../data/stashClient';
import { useAuthenticatedUrl } from '../hooks/useAuthenticatedUrl';
import { PerformersView } from './PerformersView';
import { Meta, MetaItem } from './Meta';

import './SceneView.scss';

type Props = {
    scene: SceneInfo;
};

export function SceneView({ scene }: Props) {
    const auth = useAuthenticatedUrl();

    const metaItems = useMemo<MetaItem[]>(() => {
        const items: MetaItem[] = [];
        if (scene.date) {
            items.push({
                key: 'date',
                text: new Date(scene.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                }),
            });
        }
        if (scene.studio) {
            items.push({
                key: 'studio',
                text: scene.studio.name,
                icon: Clapperboard,
            });
        }
        return items;
    }, [scene]);

    return (
        <div className="scene">
            <div className="media">
                <div className="cover">
                    <img src={auth(scene.paths.screenshot)} alt="" />
                </div>
                <PerformersView performers={scene.performers} />
            </div>

            <div className="scene-details">
                <h1 id={scene.id}>{scene.title}</h1>
                <Meta items={metaItems} />

                {!!scene.tags?.length && (
                    <div className="tags">
                        {scene.tags.map((t) => (
                            <span className="tag" key={t.id}>
                                {t.name}
                            </span>
                        ))}
                    </div>
                )}

                {scene.details && <p className="details">{scene.details}</p>}
            </div>
        </div>
    );
}
