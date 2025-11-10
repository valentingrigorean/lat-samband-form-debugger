'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "2b4506143bf93c6444b2f65b444d8da3",
"version.json": "6c3b7962a27101e10b89090a91503039",
"index.html": "69444e91b822cf422c9b5466e4f298d5",
"/": "69444e91b822cf422c9b5466e4f298d5",
"main.dart.js": "23c9faa11439adcd209290145a7ffd26",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"main.dart.mjs": "1640f995bb03d137cab04863c87a5d49",
"manifest.json": "9a46c731d5b6e6505c0d0d65886f66bd",
"main.dart.wasm": "34cd31e18426d7f0c53f0f03f3d2845d",
"assets/AssetManifest.json": "c3ccf36be7274f91659d2e5e889d50bc",
"assets/NOTICES": "6b0a5e9d2f0bfbb52bce8aa0ead11dff",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/AssetManifest.bin.json": "ce2b6b2bef17b1b1608a8a3ccdd9c9e8",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "dcbf5e1cacff4779df7a66da1c71ab71",
"assets/packages/flutter_map/lib/assets/flutter_map_logo.png": "208d63cc917af9713fc9572bd5c09362",
"assets/packages/lat_samband_core/assets/i18n/en.json": "5894f28be416b752606c6390d5c861e6",
"assets/packages/lat_samband_core/assets/i18n/da.json": "43a7f68bd5ed600c5d2ce7e2f4472294",
"assets/packages/lat_samband_core/assets/i18n/nb.json": "855e3a9fadc361bde35c7073d2d57385",
"assets/packages/snla_form/assets/img/forms/equipment.svg": "ca5c4791cf04b1fd05aa14587a1ec102",
"assets/packages/snla_form/assets/img/forms/temperature.svg": "dc752ed03f153ded0c5c14bdba0c94c5",
"assets/packages/snla_form/assets/img/forms/wind.svg": "efca67d224a6d6c2afd8a5c1d64a48a0",
"assets/packages/snla_form/assets/img/forms/landslide.svg": "d47f80673111c7f6f7792992895545dd",
"assets/packages/snla_form/assets/img/forms/helicopter_urban.svg": "3f8da91342e7ff85cefa4239bd7b850d",
"assets/packages/snla_form/assets/img/forms/respiration.svg": "238114dd1031e12484625ba2aa863b5b",
"assets/packages/snla_form/assets/img/forms/avalance_terrain.svg": "d47f80673111c7f6f7792992895545dd",
"assets/packages/snla_form/assets/img/forms/mountain_rescue.svg": "9f8ca1d8ff599578383ed49c4d44c05b",
"assets/packages/snla_form/assets/img/forms/smiley_neutral.svg": "3c52c2ade10d3767a26701ff29b94e3c",
"assets/packages/snla_form/assets/img/forms/water_rescue.svg": "eddaa5556478d9412161a6865ba18c5e",
"assets/packages/snla_form/assets/img/forms/fuel.svg": "b927b7a2d1a2b99f922b423109ad21cd",
"assets/packages/snla_form/assets/img/forms/collaboration_procedure.svg": "a945d445952332ebe40ebf8a1aa591c3",
"assets/packages/snla_form/assets/img/forms/male.svg": "d4e581682f33f242f9cbeedcbc64c762",
"assets/packages/snla_form/assets/img/forms/rescue_search.svg": "0099bfe419774ffc456d91ec037b1679",
"assets/packages/snla_form/assets/img/forms/plane.svg": "0435c017ae41214e6378dbdfa8f48fd0",
"assets/packages/snla_form/assets/img/forms/ambulance.svg": "d30e85ea1cd29839604043d1f7191e5c",
"assets/packages/snla_form/assets/img/forms/approve.svg": "d4f0c229ee0e1368701e923c943ebbff",
"assets/packages/snla_form/assets/img/forms/helicopter_land.svg": "f4c6da51f64ae1941ad76772a92f323c",
"assets/packages/snla_form/assets/img/forms/smiley__superhappy.svg": "c69f043bd3554aeb1de896504527d664",
"assets/packages/snla_form/assets/img/forms/helicopter_water.svg": "de99c0102c389483c2294e213d3727ab",
"assets/packages/snla_form/assets/img/forms/smiley_happy.svg": "9c711abcfc5a539d3f9447fa0a413f10",
"assets/packages/snla_form/assets/img/forms/position.svg": "0af9fa93578bf6262118fc19a719def9",
"assets/packages/snla_form/assets/img/forms/note.svg": "e0b30040d3da740e626c5156d1948fa0",
"assets/packages/snla_form/assets/img/forms/evaluation.svg": "78d5c3907fb1fd6bf42f6af6413b3bed",
"assets/packages/snla_form/assets/img/forms/land.svg": "8b78ea10ea833cff3699dbea40979679",
"assets/packages/snla_form/assets/img/forms/helicopter_rescue.svg": "8f5b11142a9d40ddf1402a8f41b6feb0",
"assets/packages/snla_form/assets/img/forms/warning.svg": "3acb4e3fca70bbd97176e393640029f2",
"assets/packages/snla_form/assets/img/forms/circulation.svg": "6cb8c8b2091f9bb385c5072657953766",
"assets/packages/snla_form/assets/img/forms/hospital.svg": "d1d1870df5fb33e4bb861b746f75de7d",
"assets/packages/snla_form/assets/img/forms/mission.svg": "3c311f9f4b5738f01210531bc73929e4",
"assets/packages/snla_form/assets/img/forms/info.svg": "3c311f9f4b5738f01210531bc73929e4",
"assets/packages/snla_form/assets/img/forms/treatment.svg": "e530ccf3c6f5012340ccc7652343cfcf",
"assets/packages/snla_form/assets/img/forms/ice_rescue.svg": "7a68416520dca51b29d5902f1b9d81d1",
"assets/packages/snla_form/assets/img/forms/rescue.svg": "006eeb9379d4a298136dbc9d29509240",
"assets/packages/snla_form/assets/img/forms/helipad.svg": "f43f995bc3bb49e1165e6e70ef7651cc",
"assets/packages/snla_form/assets/img/forms/urban.svg": "1bf594f6545ba80ddd57864b948e12a1",
"assets/packages/snla_form/assets/img/forms/report.svg": "0a4e3475dd2833bdb324798ade0d0709",
"assets/packages/snla_form/assets/img/forms/resource.svg": "5ffea34cc0357d59eaae4f78557faa2d",
"assets/packages/snla_form/assets/img/forms/operational_outcome.svg": "7e3c870a9fe63502331369731874d47d",
"assets/packages/snla_form/assets/img/forms/smiley_sad.svg": "8b8b9cedae5f037837c647331e164271",
"assets/packages/snla_form/assets/img/forms/feedback.svg": "313b4ad77c8074dc3bfba663892c2938",
"assets/packages/snla_form/assets/img/forms/risk.svg": "ae8430c8a662f9a39682b7f4e39cae06",
"assets/packages/snla_form/assets/img/forms/medication.svg": "b8552d1795e8422a6b0b83bab8cd8c40",
"assets/packages/snla_form/assets/img/forms/respiratory_tract.svg": "bf0165063254d0682381a68b39a611d7",
"assets/packages/snla_form/assets/img/forms/earth_rescue.svg": "190b2905c0252c8214e71a86a6820716",
"assets/packages/snla_form/assets/img/forms/patient.svg": "b774b1a65054e36250d7862ca7ca5936",
"assets/packages/snla_form/assets/img/forms/glacier.svg": "7a68416520dca51b29d5902f1b9d81d1",
"assets/packages/snla_form/assets/img/forms/avalanche_rescue.svg": "b23a994567e053268d6d8551b6885a61",
"assets/packages/snla_form/assets/img/forms/landslide_exposed.svg": "5511fb6c92249d293f2584de911123c3",
"assets/packages/snla_form/assets/img/forms/clock.svg": "93f46e34adb8a92253fe347759b6d943",
"assets/packages/snla_form/assets/img/forms/injury_treatment.svg": "59ff2f8ca9d9e325c1397d7418d559b4",
"assets/packages/snla_form/assets/img/forms/diagnostics.svg": "0388d095ae858653220d299b528bd407",
"assets/packages/snla_form/assets/img/forms/water.svg": "79613fda2fc261c96c18317f022819b1",
"assets/packages/snla_form/assets/img/forms/smiley_supersad.svg": "85efb3b8cec2ad98121a27887eaa1e00",
"assets/packages/snla_form/assets/img/forms/urban_rescue.svg": "b329b5e58a027c1b10b3d1fdd85669f0",
"assets/packages/snla_form/assets/img/forms/helicopter_search.svg": "0099bfe419774ffc456d91ec037b1679",
"assets/packages/snla_form/assets/img/forms/effort_and_collaboration.svg": "5ffea34cc0357d59eaae4f78557faa2d",
"assets/packages/snla_form/assets/img/forms/context.svg": "d36d0ce99216ed2492fd8715f6f84165",
"assets/packages/snla_form/assets/img/forms/mission_outcome.svg": "18bb0432dad329b0ceda1cd37f09b80d",
"assets/packages/snla_form/assets/img/forms/female.svg": "d7e5837489cd92b93334a667abdeff8c",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/AssetManifest.bin": "ddee607261b9f5d39acf82f0ccaabfef",
"assets/fonts/MaterialIcons-Regular.otf": "12e6b4f4e804a640fa3872651b47580f",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"main.dart.wasm",
"main.dart.mjs",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
