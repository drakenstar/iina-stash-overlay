import { Config } from "./types";

export const MSG_SET_CONFIG = "iina-stash-overlay:setConfig";

export interface SetConfigMessagePayload extends Config {}

export const MSG_SET_FILE = "iina-stash-overlay:setFile";

export interface SetFileMessagePayload {
  url: string;
}
