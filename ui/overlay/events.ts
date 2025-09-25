import { Config } from './config/ConfigContext';

export const MSG_SET_CONFIG = 'iina-stash-overlay:setConfig';

export interface SetConfigMessagePayload extends Config {}

export const MSG_SET_FILE = 'iina-stash-overlay:setFile';

export interface SetFileMessagePayload {
    url: string;
}

export const MSG_WEB_VIEW_ERROR = 'inna-stash-overlay:webViewError';

export interface WebViewErrorPayload {
    error: unknown;
}
