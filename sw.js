// Luring penuh: berkas permainan disimpan saat pertama dibuka. Naikkan versi setiap rilis.
const V = 'kj-4', ISI = ['./', 'index.html', 'manifest.webmanifest', 'ikon.svg', 'src/style.css', 'src/ui.js', 'src/scene.js', 'src/engine.js', 'src/content.js', 'src/jaga.js', 'src/panggung3d.js', 'src/model3d.js', 'lib/three.module.min.js', 'src/dagang.js', 'src/lukis.js', 'src/warung.js', 'src/dunia.js', 'src/peta.js', 'src/suara.js', 'src/kripto.js', 'fonts/chango.woff2', 'fonts/nunito.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(ISI)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(a => a || fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(V).then(c => c.put(e.request, k))); } return r; })));
});
