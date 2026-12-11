import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createApp } from '../app.mjs';
import { agencyPages, agencyOrigin } from '../../web/src/lib/agencySeo.js';

test('public agency URLs serve unique crawlable documents and retain SPA assets', async () => {
  const staticDirectory = fileURLToPath(new URL('../../../dist/apps/web/', import.meta.url));
  const server = createApp({ store: {}, config: { origin: agencyOrigin }, staticDirectory }).listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  try {
    for (const [route, page] of Object.entries(agencyPages)) {
      const res = await fetch(base + route, { redirect: 'manual' });
      assert.equal(res.status, 200, route);
      const html = await res.text();
      assert.equal((html.match(/<title>/g) || []).length, 1, route);
      assert.ok(html.includes(page.heading), route);
      assert.ok(html.includes('href="' + agencyOrigin + route + '"'), route);
      assert.ok(html.includes('data-react-helmet="true"'), route);
      const schema = JSON.parse(html.match(/type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
      assert.equal(schema['@graph'][2].url, agencyOrigin + route);
      assert.match(html, /type="module"[^>]*src="\/assets\//);
      assert.ok(html.includes('/project-brief-checklist'));
    }
    const brief = await fetch(base + '/creative-project-brief-template.md');
    assert.equal(brief.status, 200);
    assert.match(await brief.text(), /Final approval recorded/);
    for (const route of ['/privacy', '/privacy-policy', '/terms', '/param-vir-chakra']) {
      const res = await fetch(base + route);
      assert.equal(res.status, 200);
      const html = await res.text();
      assert.ok(!html.includes('<link data-react-helmet="true" rel="canonical" href="' + agencyOrigin + '/">'), route);
      assert.ok(!html.includes('Creative design, video and web services in Ahmedabad'), route);
      assert.match(html, /type="module"[^>]*src="\/assets\//);
    }
    const sitemap = await readFile(staticDirectory + '/sitemap.xml', 'utf8');
    assert.ok(sitemap.includes(agencyOrigin + '/project-brief-checklist'));
    assert.ok(!sitemap.includes(agencyOrigin + '/pvclive'));
    const privatePage = await fetch(base + '/admin/ayambil');
    assert.equal(privatePage.status, 200);
    assert.match(privatePage.headers.get('cache-control'), /no-store/);
    const privateApi = await fetch(base + '/api/not-a-route');
    assert.equal(privateApi.status, 404);
    assert.match(privateApi.headers.get('content-type'), /json/);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
