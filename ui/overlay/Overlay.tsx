import { Provider as ConfigProvider } from './config/ConfigContext';
import { useIinaBridge } from './bridge/useIinaBridge';
import { SceneContainer } from './SceneContainer';

export function Overlay() {
    const { config, fileUrl } = useIinaBridge();
    // If either the configuration or filelUrl have not been provided, then just don't display anything.
    if (!config || !fileUrl) {
        return null;
    }
    return (
        <ConfigProvider value={config}>
            <div className="overlay">
                <SceneContainer fileUrl={fileUrl} />
            </div>
        </ConfigProvider>
    );
}
