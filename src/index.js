const {
  event,
  overlay,
  console,
  menu,
  http,
  preferences,
} = iina;

event.on("iina.window-loaded", () => {
  console.log(preferences.get('stash-overlay_endpoint-url'), preferences.get('stash-overlay_api-key'));

  overlay.loadFile("dist/ui/overlay/index.html");

  menu.addItem(
    menu.item("Show Video Overlay", () => {
      overlay.show()
    }),
  );
  menu.addItem(
    menu.item("Hide Video Overlay", () => {
      overlay.hide()
    }),
  );

  http.post(`${preferences.get('stash-overlay_endpoint-url')}/graphql`, {
    headers: {
      'ApiKey': preferences.get('stash-overlay_api-key'),
      'Content-Type': 'application/json',
    },
    data: {
      query: `query { version{ version }}`
    }
  }).then(response => {
    console.log(response.data);
  }).catch(err => {
    console.error(err);
  });
});
