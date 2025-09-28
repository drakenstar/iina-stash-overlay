import { useConfig, useFileURL } from './data/ExternalState';
import { SceneContainer } from './SceneContainer';

export function Overlay() {
    const config = useConfig();
    const fileURL = useFileURL();
    if (!config || !fileURL) {
        return null;
    }
    return (
        <div className="overlay">
            <SceneContainer fileUrl={fileURL} />
        </div>
    );
}
