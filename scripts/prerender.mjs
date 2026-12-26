// After "vite build": writes every page as a finished HTML file in dist/,
// so visitors see the page instantly, before any JavaScript runs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const tags = fs.readFileSync(path.join(root, 'tracking-tags.html'), 'utf8').trim();
const { render, pages } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const [key, p] of Object.entries(pages)) {
  const meta = [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}">`,
    p.noindex ? '<meta name="robots" content="noindex">' : '',
    p.og ? `<meta property="og:type" content="website">\n<meta property="og:title" content="${esc(p.title)}">\n<meta property="og:description" content="We help developers get Meta Ads leads that convert into site visits and sales. Get your 90-day sell-out strategy.">` : '',
  ].filter(Boolean).join('\n');
  const html = template
    .replace('<!--page-meta-->', () => meta)
    .replace('<!--tracking-tags-->', () => tags)
    .replace('<!--page-key-->', key)
    .replace('<!--app-html-->', () => render(key));
  fs.writeFileSync(path.join(dist, p.file), html);
  console.log('  wrote', p.file);
}
fs.rmSync(ssrDir, { recursive: true, force: true });
