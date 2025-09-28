import { RPCTransport } from './data/rpc';

export type Listener = (payload: any) => void;

export const PATCH_KEY: unique symbol = Symbol.for('__patchIINATransport');

type PatchMeta = {
    onMessage: (name: string, data: any) => void;
    _emit: (name: string, data?: string) => void;
};

export type PatchTarget = PatchMeta & {
    listeners?: unknown;
    [PATCH_KEY]?: PatchMeta;
};

export function isPatchTarget(target: unknown): target is PatchTarget {
    return !!(
        target &&
        typeof target === 'object' &&
        'onMessage' in target &&
        typeof target.onMessage == 'function' &&
        '_emit' in target &&
        typeof target._emit == 'function'
    );
}

/**
 * The transport that IINA injects into the web view is very basic; it only supports single listeners per event name
 * and does not provide the ability to unsubscribe.  This function wraps any transport and provides both of these
 * abilities.
 *
 * The return is a function that will unpatch the input object back to it's orginal state.
 */
export function patch(iina: unknown): asserts iina is RPCTransport {
    // Assert that the target is vaguely shaped as we are expecting.
    if (!isPatchTarget(iina)) {
        throw new Error(
            'patch: target patch object does not extend PatchTarget'
        );
    }

    // Target is already patched, this is a no-op.
    if (PATCH_KEY in iina) {
        return;
    }

    // This should be the first thing called on the page.  If any listeners are registered, then throw as likely this
    // is a logic error and should be fixed.
    const l = iina.listeners;
    if (l && typeof l == 'object' && Object.keys(l).length) {
        throw new Error(
            'patch: target object already has listeners registered'
        );
    }

    const listeners = new Map<string, Set<Listener>>();

    const listen = (name: string, callback: Listener) => {
        if (!listeners.has(name)) {
            listeners.set(name, new Set());
        }
        listeners.get(name)!.add(callback);
        return () => {
            const s = listeners.get(name);
            if (s) {
                s.delete(callback);
                if (!s.size) {
                    listeners.delete(name);
                }
            }
        };
    };

    const dispatch = (name: string, data?: string) => {
        const s = listeners.get(name);
        if (s) {
            // Create a copy of listeners so that new/removed listeners during dispatch have consistent result.
            for (const callback of Array.from(s)) {
                callback(data ? JSON.parse(data) : undefined);
            }
        }
    };

    Object.defineProperty(iina, PATCH_KEY, {
        value: {
            onMessage: iina.onMessage,
            _emit: iina._emit,
        },
        configurable: true,
    });
    iina.onMessage = listen;
    iina._emit = dispatch;
}

/**
 * Unpatches an object modified through the patch method above.
 */
export function unpatch(iina: unknown) {
    if (!isPatchTarget(iina)) {
        throw new Error('unpatch: target does not extend PatchTarget');
    }

    if (!iina[PATCH_KEY]) {
        return;
    }

    const original = iina[PATCH_KEY];
    iina.onMessage = original.onMessage;
    iina._emit = original._emit;
    delete iina[PATCH_KEY];
}
