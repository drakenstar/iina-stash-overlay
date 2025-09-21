export {};

/**
 * This definition is necessary because the current IINA definitions to not support the Web View API.
 * @see https://github.com/iina/iina-plugin-definition/issues/8
 */
declare namespace IINA {
  export type WebViewGlobal = {
    postMessage(name: string, data: any): void;
    onMessage(name: string, callback: (data: any) => void): void;
  };
}

declare global {
  interface Window {
    iina: IINA.WebViewGlobal;
  }
}
