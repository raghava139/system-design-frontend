if (navigator.serviceWorker) {
  navigator.serviceWorker
    .register("./sw.js")
    .then(() => {
      console.log("Registered Successfully");
    })
    .catch(() => {
      console.log("failed to registering the service worker");
    });
}
