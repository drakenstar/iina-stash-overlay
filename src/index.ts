iina.console.log('plugin loaded');

function postMessage(name: string, value: any): void {
    iina.console.log(`postMessage ${name} ${JSON.stringify(value)}`);
    iina.overlay.postMessage(name, value);
}

function postConfig() {
    postMessage('iina-stash-overlay:setConfig', {
        endpoint: iina.preferences.get('stash-overlay_endpoint'),
        apiKey: iina.preferences.get('stash-overlay_api-key'),
    });
}

function postFile(url: string) {
    postMessage('iina-stash-overlay:setFile', { url });
}

iina.overlay.onMessage('inna-stash-overlay:webViewError', (payload) => {
    console.error(payload);
});

iina.event.on('iina.window-loaded', () => {
    iina.console.log('window loaded');
    iina.overlay.loadFile('dist/ui/overlay/index.html');
});

iina.event.on('iina.plugin-overlay-loaded', () => {
    iina.console.log('plugin overlay loaded');
    iina.overlay.show();
});

iina.event.on('iina.file-loaded', (url) => {
    iina.console.log('plugin overlay loaded');
    // This means we are reading preferences and sending the configuration each time the file changes.  This probably
    // makes sense for now because that is currently the only time we're fetching.  These values are cached however,
    // and will be used for other requests such as mutations (e.g. star rating).
    postConfig();
    postFile(url);
});
