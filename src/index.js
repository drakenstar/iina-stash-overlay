const { event, overlay, console, menu, http, preferences } = iina;

event.on("iina.window-loaded", () => {
  overlay.loadFile("dist/ui/overlay/index.html");
  console.log("window loaded");
});

event.on("iina.plugin-overlay-loaded", () => {
  console.log("plugin overlay loaded");
});

event.on("iina.file-loaded", (url) => {
  console.log("loaded", url);
  http
    .post(`${preferences.get("stash-overlay_endpoint-url")}/graphql`, {
      headers: {
        ApiKey: preferences.get("stash-overlay_api-key"),
        "Content-Type": "application/json",
      },
      data: {
        query: `
        query($path: String!) {
          findScenes(scene_filter:{path:{value:$path, modifier:INCLUDES}}) {
            scenes {
              id
              title
              date
              studio {
                name
              }
              files {
                path
              }
              paths {
                screenshot
                preview
              }
            }
          }
        }
      `,
        variables: {
          path: url.slice("file:///Volumes/Media/Library/".length),
        },
      },
    })
    .then((response) => {
      console.log("data loaded");
      response.data.data.findScenes.scenes[0].paths.screenshot = `${
        response.data.data.findScenes.scenes[0].paths.screenshot
      }&apikey=${preferences.get("stash-overlay_api-key")}`;
      overlay.postMessage("stashInfo", response.data.data.findScenes.scenes[0]);
      overlay.show();
    })
    .catch((err) => {
      console.error(err);
    });
});
