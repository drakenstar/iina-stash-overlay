import { useEffect, useState } from 'react';
import { useConfig } from '../config/ConfigContext';
import { fetchSceneByPath } from '../data/stashClient';
import { Scene } from '../types';

export function useSceneQuery(fileUrl: string | null) {
    const { endpoint, apiKey } = useConfig();
    const [data, setData] = useState<Scene | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<unknown>(null);

    useEffect(() => {
        if (!fileUrl) {
            setData(null);
            return;
        }
        const ctl = new AbortController();
        (async () => {
            try {
                setLoading(true);
                setError(null);
                const scene = await fetchSceneByPath(endpoint, apiKey, fileUrl);
                if (!ctl.signal.aborted) setData(scene);
            } catch (e) {
                if (!ctl.signal.aborted) {
                    setError(e);
                    setData(null);
                }
            } finally {
                if (!ctl.signal.aborted) setLoading(false);
            }
        })();
        return () => ctl.abort();
    }, [endpoint, apiKey, fileUrl]);

    return { data, loading, error };
}
