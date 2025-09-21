import { Provider as ConfigProvider } from './config/ConfigContext';
import { useIinaBridge } from './bridge/useIinaBridge';
import { SceneContainer } from './SceneContainer';

export function Overlay() {
    const { config, fileUrl } = useIinaBridge();
    if (!config) return <div>Waiting for config…</div>;
    return (
        <ConfigProvider value={config}>
            <SceneContainer fileUrl={fileUrl} />
        </ConfigProvider>
    );
}
