if (navigator.serviceWorker) {
  navigator.serviceWorker
    .register("./sw.js")
    .then(() => {
      console.log("registered successfully");
    })
    .catch(() => {
      console.log("error in registeration for service worker");
    });
}
