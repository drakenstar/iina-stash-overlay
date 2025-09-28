import './base.scss';

import React from 'react';
import { createRoot } from 'react-dom/client';
import { Overlay } from './Overlay';
import { createRPCClient, Provider as RPCClientProvider } from './data/rpc';
import { ExternalStateProvider } from './data/ExternalState';
import { patch } from './patchIINATransport';

document.addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('root');
    if (!el) return;

    const iina = (window as any).iina;
    patch(iina);
    const rpcClient = createRPCClient(iina);

    createRoot(el).render(
        <React.StrictMode>
            <RPCClientProvider value={rpcClient}>
                <ExternalStateProvider>
                    <Overlay />
                </ExternalStateProvider>
            </RPCClientProvider>
        </React.StrictMode>
    );
});
