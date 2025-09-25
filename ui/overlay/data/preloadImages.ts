export function preloadImages(
    urls: readonly (string | null | undefined)[],
    signal?: AbortSignal
): Promise<{ loaded: number; failed: number }> {
    const unique = [...new Set(urls.filter(Boolean) as string[])];

    const load = (url: string) =>
        new Promise<void>((resolve, reject) => {
            if (signal?.aborted) {
                return reject(new DOMException('Aborted', 'AbortError'));
            }

            const img = new Image();
            img.decoding = 'async';

            const cleanup = () => {
                img.onload = null;
                img.onerror = null;
                if (signal) signal.removeEventListener('abort', onAbort);
            };
            const onAbort = () => {
                cleanup();
                reject(new DOMException('Aborted', 'AbortError'));
            };
            if (signal) {
                signal.addEventListener('abort', onAbort, { once: true });
            }

            img.onload = () => {
                cleanup();
                resolve();
            };
            img.onerror = () => {
                cleanup();
                reject(new Error(`fail ${url}`));
            };
            img.src = url;
        });

    return Promise.allSettled(unique.map(load)).then((results) => ({
        loaded: results.filter((r) => r.status === 'fulfilled').length,
        failed: results.filter((r) => r.status === 'rejected').length,
    }));
}
