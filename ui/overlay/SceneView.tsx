import { SceneInfo } from './data/stashClient';
import { useAuthenticatedUrl } from './hooks/useAuthenticatedUrl';

type Props = {
    scene: SceneInfo;
};

export function SceneView({ scene }: Props) {
    const auth = useAuthenticatedUrl();

    return (
        <div className="scene">
            <div className="media">
                <div className="cover">
                    <img src={auth(scene.paths.screenshot)} alt="" />
                </div>
                <div className="performers">
                    {scene.performers.map((performer) => (
                        <div className="performer" key={performer.id}>
                            <div className="portrait">
                                <img
                                    src={auth(performer.image_path)}
                                    alt={performer.name}
                                />
                            </div>
                            <div className="performer-name">
                                {performer.name}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="scene-details">
                <h1 id={scene.id}>{scene.title}</h1>
                <div className="meta">
                    {scene.studio?.name && (
                        <span className="studio">{scene.studio.name}</span>
                    )}
                    {scene.studio?.name && scene.date && (
                        <span className="sep">•</span>
                    )}
                    {scene.date && <span className="date">{scene.date}</span>}
                </div>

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
