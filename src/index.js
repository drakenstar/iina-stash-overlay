const {
  event,
  overlay,
  console,
  menu,
} = iina;

console.log("Plugin is running");


event.on("iina.window-loaded", () => {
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
});
