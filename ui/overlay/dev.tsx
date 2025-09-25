import '../shared.scss';

import React from 'react';
import { createRoot } from 'react-dom/client';
import { Overlay } from './Overlay';

const listeners: Record<string, ((data: any) => void)[]> = {};

window.iina = {
    onMessage(name: string, callback: (data: any) => void) {
        if (!listeners[name]) {
            listeners[name] = [];
        }
        listeners[name].push(callback);
    },
    postMessage(name: string, payload: any) {
        listeners[name]?.forEach((callback) => callback(payload));
    },
};

const el = document.getElementById('root')!;
createRoot(el).render(
    <React.StrictMode>
        <Overlay />
    </React.StrictMode>
);
