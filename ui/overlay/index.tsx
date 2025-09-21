import '../shared.scss';

import React from 'react';
import { createRoot } from 'react-dom/client';
import { Overlay } from './Overlay';

document.addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('root');
    if (!el) return;
    createRoot(el).render(
        <React.StrictMode>
            <Overlay />
        </React.StrictMode>
    );
});
