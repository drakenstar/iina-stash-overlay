import { createContext, useContext, useEffect, useState } from 'react';

import { useRPCClient } from './rpc';

export type Config = {
    endpoint: string;
    apiKey: string;
};

type ExternalState = {
    config: Config | null;
    fileURL: string | null;
};

const Context = createContext<ExternalState>({ config: null, fileURL: null });

export function useConfig() {
    const { config } = useContext(Context);
    if (!config) {
        throw new Error('config not set');
    }
    return config;
}

export function useFileURL() {
    const { fileURL } = useContext(Context);
    if (!fileURL) {
        throw new Error('fileURL not set');
    }
    return fileURL;
}

export function ExternalStateProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const client = useRPCClient();
    const [state, setState] = useState<ExternalState>({
        config: null,
        fileURL: null,
    });

    useEffect(() => {
        // TODO prevent mutations if no values have changed.
        client.onConfig((config) => {
            setState((prev) => ({ ...prev, config }));
        });
        client.onSetFile(({ url }) => {
            setState((prev) => ({ ...prev, fileURL: url }));
        });
        // TODO is there a way to cleanup these calls after unmounting?
    }, [client]);

    return (
        <Context.Provider value={state}>
            {state.config && state.fileURL && children}
        </Context.Provider>
    );
}
