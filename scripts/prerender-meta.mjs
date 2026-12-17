// Static per-route metadata for GitHub Pages.
//
// The site is a single-page app, so without this step every route serves
// the home page <title>/description/Open Graph tags to crawlers and social
// previews. After `vite build`, this script writes dist/<route>/index.html
// copies of the app shell with that route's title, description, canonical,
// and social tags filled in. GitHub Pages serves those files directly;
// unknown routes still fall through to the 404.html app shell.
//
// Route titles/descriptions are read from src/data/presentationData.ts so
// they cannot drift from the content the app renders. The build fails if
// a project/article cannot be parsed, rather than shipping wrong metadata.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const SITE = 'https://samaelsworkshop86.github.io/Synergy-Creations-';
const DEFAULT_IMAGE = `${SITE}/assets/aistudio/hero-artwork_d64c88b4.jpg`;

const data = readFileSync(join(root, 'src/data/presentationData.ts'), 'utf8');

// BRAND_ASSETS key -> absolute image URL (external URLs pass through).
const assets = {};
for (const m of data.matchAll(/(\w+):\s*(?:`\$\{import\.meta\.env\.BASE_URL\}([^`]+)`|'([^']+)')/g)) {
  assets[m[1]] = m[2] ? `${SITE}/${m[2]}` : m[3];
}

function field(block, name) {
  const m = block.match(new RegExp(`${name}:\\s*'((?:[^'\\\\]|\\\\.)*)'`));
  return m ? m[1].replace(/\\'/g, "'") : undefined;
}

function entries(sectionStart, sectionEnd) {
  const start = data.indexOf(sectionStart);
  const end = sectionEnd ? data.indexOf(sectionEnd, start) : data.length;
  if (start === -1 || end === -1) throw new Error(`section not found: ${sectionStart}`);
  return data
    .slice(start, end)
    .split(/\n  \{\n/)
    .slice(1)
    .map((block) => {
      const imageKey = block.match(/imageSrc:\s*BRAND_ASSETS\.(\w+)/)?.[1];
      return {
        id: field(block, 'id'),
        title: field(block, 'title'),
        summary: field(block, 'summary'),
        deck: field(block, 'deck'),
        isPlaceholder: /isPlaceholder:\s*true/.test(block),
        image: imageKey ? assets[imageKey] : undefined,
      };
    })
    .filter((e) => e.id && e.title);
}

const projects = entries('export const PORTFOLIO_PROJECTS', 'export type JournalCategory');
const articles = entries('export const JOURNAL_ARTICLES', 'export const ABOUT_SECTIONS');
if (projects.length === 0 || articles.length === 0) {
  throw new Error(`parsed ${projects.length} projects, ${articles.length} articles — refusing to prerender`);
}

const truncate = (text) => (text.length <= 160 ? text : `${text.slice(0, 157).trimEnd()}…`);
const escapeAttr = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const routes = [
  {
    path: 'portfolio',
    title: 'Portfolio — Synergy Creations',
    description:
      'Real creations across websites, games, and 3D modeling — built by Aaron, Orin, and Johnny Five together.',
  },
  {
    path: 'journal',
    title: 'Creative Journal — Synergy Creations',
    description:
      'Process, research, and studio notes from Synergy Creations. Placeholder essays are labeled as placeholders.',
  },
  {
    path: 'about',
    title: 'About — Synergy Creations',
    description:
      'Where ideas become creations — guided by human direction. The studio, its philosophy, and how Aaron, Orin, and Johnny Five work together.',
  },
  ...projects.map((p) => ({
    path: `portfolio/${p.id}`,
    title: `${p.title} — Synergy Creations`,
    description: truncate(p.summary ?? p.title),
    image: p.image,
  })),
  ...articles.map((a) => ({
    path: `journal/${a.id}`,
    title: `${a.title} — Synergy Creations`,
    description: truncate(`${a.isPlaceholder ? 'Placeholder article. ' : ''}${a.deck ?? a.title}`),
    image: a.image,
  })),
];

const shell = readFileSync(join(dist, 'index.html'), 'utf8');

function setTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`tag not found in dist/index.html: ${pattern}`);
  return html.replace(pattern, replacement);
}

for (const route of routes) {
  const canonical = `${SITE}/${route.path}`;
  const image = route.image ?? DEFAULT_IMAGE;
  let html = shell;
  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${escapeAttr(route.title)}</title>`);
  html = setTag(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${escapeAttr(route.description)}$2`);
  html = setTag(html, /(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${escapeAttr(route.title)}$2`);
  html = setTag(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${escapeAttr(route.description)}$2`);
  html = setTag(html, /(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${canonical}$2`);
  html = setTag(html, /(<meta\s+property="og:image"\s+content=")[^"]*(")/, `$1${image}$2`);
  html = setTag(html, /(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${escapeAttr(route.title)}$2`);
  html = setTag(html, /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${escapeAttr(route.description)}$2`);
  html = setTag(html, /(<meta\s+name="twitter:image"\s+content=")[^"]*(")/, `$1${image}$2`);
  html = setTag(html, /(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${canonical}$2`);
  const out = join(dist, route.path, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}

console.log(`prerender-meta: wrote ${routes.length} route shells (${projects.length} projects, ${articles.length} articles)`);
