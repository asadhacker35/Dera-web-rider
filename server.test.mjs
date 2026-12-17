import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createApp, hasFileExtension, isBlockedPath } from './server.js';
import { verifyBuildAssets } from './scripts/verify-build.mjs';

test('verifyBuildAssets confirms all required rider bundle assets exist', () => {
  const assets = verifyBuildAssets();
  assert.deepEqual(assets, ['index.html', 'js/rider.js', 'css/styles.css', 'server.js']);
});

test('isBlockedPath blocks dotfiles, config/rules, server source, scripts, and traversal', () => {
  assert.equal(isBlockedPath('/.env'), true);
  assert.equal(isBlockedPath('/.env.example'), true);
  assert.equal(isBlockedPath('/package.json'), true);
  assert.equal(isBlockedPath('/server.js'), true);
  assert.equal(isBlockedPath('/scripts/verify-build.mjs'), true);
  assert.equal(isBlockedPath('/firestore.rules'), true);
  assert.equal(isBlockedPath('/firestore.indexes.json'), true);
  assert.equal(isBlockedPath('/firebase-applet-config.json'), true);
  assert.equal(isBlockedPath('/../etc/passwd'), true);

  assert.equal(isBlockedPath('/'), false);
  assert.equal(isBlockedPath('/index.html'), false);
  assert.equal(isBlockedPath('/js/rider.js'), false);
  assert.equal(isBlockedPath('/css/styles.css'), false);
  assert.equal(isBlockedPath('/deliveries'), false);
});

test('hasFileExtension distinguishes static assets from SPA routes', () => {
  assert.equal(hasFileExtension('/js/rider.js'), true);
  assert.equal(hasFileExtension('/missing.png'), true);
  assert.equal(hasFileExtension('/deliveries'), false);
  assert.equal(hasFileExtension('/cod'), false);
  assert.equal(hasFileExtension('/'), false);
});

test('Express server serves rider app, static assets, SPA routes, and blocks private files', async () => {
  const app = createApp();
  const server = http.createServer(app);

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const healthRes = await fetch(`${baseUrl}/api/health`);
    assert.equal(healthRes.status, 200);
    assert.deepEqual(await healthRes.json(), { ok: true, app: 'rider' });

    const rootRes = await fetch(`${baseUrl}/`);
    assert.equal(rootRes.status, 200);
    assert.equal(rootRes.headers.get('cache-control'), 'no-cache');
    const rootHtml = await rootRes.text();
    assert.match(rootHtml, /Dera Shanwari — Rider Delivery App/);

    const swRes = await fetch(`${baseUrl}/sw.js`);
    assert.equal(swRes.status, 200);
    assert.equal(swRes.headers.get('cache-control'), 'no-cache');

    const cssRes = await fetch(`${baseUrl}/css/styles.css`);
    assert.equal(cssRes.status, 200);
    assert.match(cssRes.headers.get('content-type') || '', /text\/css/);

    const spaRes = await fetch(`${baseUrl}/deliveries`);
    assert.equal(spaRes.status, 200);
    const spaHtml = await spaRes.text();
    assert.match(spaHtml, /id="root"/);

    for (const blocked of ['/package.json', '/.env.example', '/firestore.rules', '/scripts/verify-build.mjs']) {
      const res = await fetch(`${baseUrl}${blocked}`);
      assert.equal(res.status, 404);
    }

    const missingAsset = await fetch(`${baseUrl}/does-not-exist.png`);
    assert.equal(missingAsset.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
