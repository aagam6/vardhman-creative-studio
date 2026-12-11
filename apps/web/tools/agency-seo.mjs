import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { agencyPages, agencyOrigin, agencySchema } from '../src/lib/agencySeo.js';

const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
export function renderAgencySeo(source, route) {
  const page = agencyPages[route];
  const meta = (key, value, property = false) => `<meta data-react-helmet="true" ${property ? 'property' : 'name'}="${key}" content="${escape(value)}">`;
  const tags = `<title>${escape(page.title)}</title>${meta('description', page.description)}<link data-react-helmet="true" rel="canonical" href="${agencyOrigin + route}">${meta('og:title', page.title, true)}${meta('og:description', page.description, true)}${meta('og:url', agencyOrigin + route, true)}${meta('og:type', 'website', true)}${meta('og:site_name', 'Vardhman Creative Studio', true)}${meta('og:image', agencyOrigin + '/assets/logo.png', true)}${meta('twitter:card', 'summary')}${meta('twitter:title', page.title)}${meta('twitter:description', page.description)}${meta('twitter:image', agencyOrigin + '/assets/logo.png')}<script data-react-helmet="true" type="application/ld+json">${JSON.stringify(agencySchema(route)).replaceAll('<', '\\u003c')}</script>`;
  const resource = route === '/project-brief-checklist' ? '<p><a href="/creative-project-brief-template.md" download>Download the free brief template</a></p>' : '';
  const projects = route === '/' ? '<p>Digital projects: <a href="https://acadexa.in/">Acadexa school ERP</a> and <a href="https://vardhmanflow.com/">Vardhman Flow</a>.</p>' : '';
  const body = `<main style="max-width:64rem;margin:5rem auto;padding:1.5rem;font-family:system-ui;line-height:1.7"><h1>${escape(page.heading)}</h1><p>${escape(page.introduction)}</p>${resource}${page.sections.map(s => `<section><h2>${escape(s.title)}</h2><p>${escape(s.text)}</p></section>`).join('')}${projects}<nav aria-label="Studio pages"><a href="/">Home</a> · <a href="/about">About</a> · <a href="/services">Services</a> · <a href="/project-brief-checklist">Project brief checklist</a> · <a href="/#contact">Contact</a></nav></main>`;
  return source.replace(/<title>[\s\S]*?<\/title>/gi, '')
    .replace(/<meta\b[^>]*(?:name=["']description["']|property=["']og:[^"']+["']|name=["']twitter:[^"']+["'])[^>]*>/gi, '')
    .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, '')
    .replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, '')
    .replace('</head>', tags + '</head>')
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

export async function generateAgencySeo(directory) {
  const source = await readFile(path.join(directory, 'index.html'), 'utf8');
  // Routes with their own React metadata must retain the neutral SPA shell.
  await writeFile(path.join(directory, 'spa.html'), source);
  for (const route of Object.keys(agencyPages)) {
    const target = route === '/' ? directory : path.join(directory, route.slice(1));
    await mkdir(target, { recursive: true });
    await writeFile(path.join(target, 'index.html'), renderAgencySeo(source, route));
  }
}
