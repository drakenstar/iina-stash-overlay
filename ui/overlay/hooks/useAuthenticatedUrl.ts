import { useCallback } from 'react';
import { useConfig } from '../config/ConfigContext';

export function useAuthenticatedUrl() {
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
