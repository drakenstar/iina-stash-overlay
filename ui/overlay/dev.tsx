import './base.scss';

import React from 'react';
import { createRoot } from 'react-dom/client';
import { Overlay } from './Overlay';
import { Provider as RPCClientProvider, createRPCClient } from './data/rpc';
import { ExternalStateProvider } from './data/ExternalState';

const listeners: Record<string, ((data: any) => void)[]> = {};

const rpcClient = createRPCClient({
    onMessage(name: string, callback: (data: any) => void) {
        if (!listeners[name]) {
            listeners[name] = [];
        }
        listeners[name].push(callback);
        return () => {};
    },
    postMessage(name: string, payload: any) {
        console.log('postMessage', name, payload);
    },
});

(window as any)._emit = (name: string, payload: any) => {
    listeners[name]?.forEach((callback) => callback(payload));
};

const el = document.getElementById('root')!;
createRoot(el).render(
    <React.StrictMode>
        <RPCClientProvider value={rpcClient}>
            <ExternalStateProvider>
                <Overlay />
            </ExternalStateProvider>
        </RPCClientProvider>
    </React.StrictMode>
);
