import { useEffect, useState } from 'react';
import {
    MSG_SET_CONFIG,
    SetConfigMessagePayload,
    MSG_SET_FILE,
    SetFileMessagePayload,
} from '../events';

/**
 * useIinaBridge is a hook that returns values that will be updated as messages are received from plugin messages.
 *
 * Currently two data values are exported:
 * - config — configuration values for making requests to a Stash endpoint.
 * - fileUrl — string value of the file currently loaded.
 */
export function useIinaBridge() {
    const [config, setConfig] = useState<SetConfigMessagePayload | null>(null);
    const [fileUrl, setFileUrl] = useState<string | null>(null);

    useEffect(() => {
        window.iina.onMessage(
            MSG_SET_CONFIG,
            (config: SetConfigMessagePayload) => {
                console.log('config set', config);
                setConfig(config);
            }
        );
        window.iina.onMessage(MSG_SET_FILE, ({ url }: SetFileMessagePayload) =>
            setFileUrl(url)
        );
    }, []);

    return { config, fileUrl };
}
