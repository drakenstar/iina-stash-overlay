import { Scene } from './types';

type Props = { scene: Scene };
export function SceneView({ scene }: Props) {
    return (
        <div className='scene'>
            <h3>{scene.title ?? '(untitled)'}</h3>
            <div>{scene.studio?.name ?? '—'}</div>
            <img
                src={scene.paths.screenshot}
                alt=''
                style={{ maxWidth: '100%' }}
            />
        </div>
    );
}
