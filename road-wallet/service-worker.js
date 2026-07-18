// ----------------------------------------------------
// Minimal Service Worker for Road Wallet
// ----------------------------------------------------
// This file doesn't add offline support (yet) -- its main
// job right now is to satisfy the browser's requirement
// that an app have a registered service worker before it
// will offer to be "installed" to a home screen.
// ----------------------------------------------------
 
// Runs once, when the service worker is first installed
self.addEventListener("install", function (event) {
    console.log("Road Wallet service worker installed.");
    // skipWaiting() makes the new service worker take over
    // immediately, instead of waiting for old tabs to close
    self.skipWaiting();
});
 
// Runs once the service worker takes control of the page
self.addEventListener("activate", function (event) {
    console.log("Road Wallet service worker activated.");
});
 
// Fires for every network request the page makes.
// For now we just let the request pass through normally
// (no caching yet). This is what marks the app as
// "installable" in Chrome's eyes.
self.addEventListener("fetch", function (event) {
    event.respondWith(fetch(event.request));
});