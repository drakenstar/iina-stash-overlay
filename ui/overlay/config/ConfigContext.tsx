import { createContext, useContext } from 'react';

export interface Config {
    endpoint: string;
    apiKey: string;
}

const Context = createContext<Config | null>(null);

export const Provider = Context.Provider;

export function useConfig() {
    const v = useContext(Context);
    if (!v) throw new Error('Configuration context not provided');
    return v;
}
