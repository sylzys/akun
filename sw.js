"use strict";
const PREFIX = "english-adventure:" + self.registration.scope + ":";
const CACHE = PREFIX + "cloud-rewards-1c7063574f420544";
const ASSETS = ["index.html", "manifest.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];
const URLS = ASSETS.map(p => new URL(p,self.registration.scope).href);
const INDEX = URLS[0];
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(URLS.map(url => new Request(url,{cache:"reload"})));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for(const key of await caches.keys()) {
      if(key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const req=event.request;
  if(req.method !== "GET") return;
  const url=new URL(req.url);
  const appRoot=new URL(self.registration.scope);
  if(url.origin !== appRoot.origin) return;
  const clean=url.origin+url.pathname;
  const isHome=clean===appRoot.href || clean===INDEX;
  if(req.mode==="navigate" && isHome) {
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      return await cache.match(INDEX) || await fetch(req);
    })());
  } else if(URLS.includes(clean)) {
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      return await cache.match(clean) || await fetch(req);
    })());
  }
});
