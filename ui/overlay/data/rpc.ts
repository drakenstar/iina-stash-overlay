import { createContext, useContext } from 'react';

import { Config } from './ExternalState';

export interface RPCTransport {
    postMessage(name: string, data: any): void;
    onMessage(name: string, callback: (data: any) => void): () => void;
}

export function createRPCClient(transport: RPCTransport) {
    function onConfig(callback: (config: Config) => void) {
        transport.onMessage('iina-stash-overlay:setConfig', callback);
    }

    function onSetFile(callback: ({ url }: { url: string }) => void) {
        transport.onMessage('iina-stash-overlay:setFile', callback);
    }

    function log() {}

    return { onConfig, onSetFile, log };
}

const Context = createContext<ReturnType<typeof createRPCClient> | null>(null);

export const Provider = Context.Provider;

export function useRPCClient() {
    const v = useContext(Context);
    if (!v) throw new Error('RPC client context not provided');
    return v;
}
