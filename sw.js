/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([
  {
    "url": "sw-notifications.js",
    "revision": "465aaca6f0a80b8b6c9da700af040815"
  },
  {
    "url": "registerSW.js",
    "revision": "402b66900e731ca748771b6fc5e7a068"
  },
  {
    "url": "pwa-maskable-512x512.png",
    "revision": "943760d17996141048b4c56382e62345"
  },
  {
    "url": "pwa-512x512.png",
    "revision": "28fca41c4244df03cb5f18cb46d49505"
  },
  {
    "url": "pwa-192x192.png",
    "revision": "6c4fbe4079c65855aac31c220854b7b5"
  },
  {
    "url": "index.html",
    "revision": "6beea3171da764bc0a0d4eaf6ab2fea8"
  },
  {
    "url": "firebase-messaging-sw.js",
    "revision": "9327b398507f31c1625a572cf451a00f"
  },
  {
    "url": "apple-touch-icon.png",
    "revision": "6fc6120331735470d1f8491cf9ba5c7c"
  },
  {
    "url": "favicon.ico",
    "revision": "670d439fbdb024b55bbce8d1261fb19e"
  },
  {
    "url": "js/rider.js",
    "revision": "7199529e52a85b2d924573374585a97a"
  },
  {
    "url": "css/styles.css",
    "revision": "c20b226646df833f2fdee50d1ea926f4"
  },
  {
    "url": "css/premium-3d-theme.css",
    "revision": "619f6d840a5cc3e66e8333f4a765e19c"
  },
  {
    "url": "branding/rider/apple-touch-icon.png",
    "revision": "6fc6120331735470d1f8491cf9ba5c7c"
  },
  {
    "url": "branding/rider/rider-icon-192.png",
    "revision": "6c4fbe4079c65855aac31c220854b7b5"
  },
  {
    "url": "branding/rider/rider-icon-512.png",
    "revision": "28fca41c4244df03cb5f18cb46d49505"
  },
  {
    "url": "branding/rider/rider-maskable-512.png",
    "revision": "943760d17996141048b4c56382e62345"
  },
  {
    "url": "branding/rider/favicon.png",
    "revision": "a75d08e0f6320cf895ba2d879b6d2476"
  },
  {
    "url": "manifest.webmanifest",
    "revision": "80d2b49370d5ac69372bf0e88202ac75"
  }
], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 15,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 25,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/botline-media\.s3\.ap-southeast-1\.amazonaws\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "dera-menu-images",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 300,
      maxAgeSeconds: 5184000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
