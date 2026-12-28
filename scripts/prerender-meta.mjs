// Build route-specific search metadata, structured data, and sitemap entries.
// Route data is read from the canonical TypeScript content registry so SEO
// output stays synchronized with the content rendered by the application.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const SITE = 'https://samaelsworkshop86.github.io/Synergy-Creations-';
const ORG_ID = SITE + '/#organization';
const WEBSITE_ID = SITE + '/#website';
const DEFAULT_IMAGE = SITE + '/assets/aistudio/hero-artwork_d64c88b4.jpg';
const LOGO = SITE + '/assets/aistudio/synergy-logo-symbol_3fa929fe.png';

const data = readFileSync(join(root, 'src/data/presentationData.ts'), 'utf8');

// Resolve both local BRAND_ASSETS entries and explicitly external image URLs.
const assets = {};
for (const match of data.matchAll(/(\w+):\s*\x60\$\{import\.meta\.env\.BASE_URL\}([^\x60]+)\x60/g)) {
  assets[match[1]] = SITE + '/' + match[2];
}
for (const match of data.matchAll(/(\w+):\s*'([^']+)'/g)) {
  if (!assets[match[1]] && /^https?:\/\//.test(match[2])) assets[match[1]] = match[2];
}

function field(block, name) {
  const match = block.match(new RegExp(name + ":\\s*'([^']*)'"));
  return match ? match[1] : undefined;
}

function entries(sectionStart, sectionEnd) {
  const start = data.indexOf(sectionStart);
  const end = sectionEnd ? data.indexOf(sectionEnd, start) : data.length;
  if (start === -1 || end === -1) throw new Error('Content section not found: ' + sectionStart);

  return data.slice(start, end)
    .split(/\n  \{\n/)
    .slice(1)
    .map((block) => {
      const imageKey = block.match(/imageSrc:\s*BRAND_ASSETS\.(\w+)/)?.[1];
      return {
        id: field(block, 'id'),
        title: field(block, 'title'),
        summary: field(block, 'summary'),
        deck: field(block, 'deck'),
        category: field(block, 'category'),
        liveUrl: field(block, 'liveUrl'),
        isPlaceholder: /isPlaceholder:\s*true/.test(block),
        image: imageKey ? assets[imageKey] : undefined,
      };
    })
    .filter((entry) => entry.id && entry.title);
}

const projects = entries('export const PORTFOLIO_PROJECTS', 'export type JournalCategory');
const articles = entries('export const JOURNAL_ARTICLES', 'export const ABOUT_SECTIONS');

if (projects.length === 0 || articles.length === 0) {
  throw new Error('Parsed ' + projects.length + ' projects and ' + articles.length + ' articles; refusing incomplete SEO output.');
}

const truncate = (text) => {
  const value = String(text ?? '').replace(/\s+/g, ' ').trim();
  return value.length <= 160 ? value : value.slice(0, 157).trimEnd() + '…';
};
const escapeAttr = (text) =>
  String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const escapeXml = (text) =>
  String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const homeRoute = {
  path: '',
  kind: 'home',
  title: 'Synergy Creations | Independent Creative Technology Studio',
  description: 'Explore original websites, browser games, interactive 3D models, AI projects, and digital artwork from Synergy Creations. Ideas have no boundaries.',
};

const routes = [
  {
    path: 'portfolio',
    kind: 'collection',
    title: 'Creative Portfolio | Websites, Games & 3D Projects — Synergy Creations',
    description: 'Explore original websites, browser games, interactive 3D models, AI projects, digital artwork, and other creative technology experiments from Synergy Creations.',
  },
  {
    path: 'journal',
    kind: 'journal',
    title: 'Creative Journal | Studio Process & Project Stories — Synergy Creations',
    description: 'Read project stories and studio notes from Synergy Creations, covering creative direction, website builds, design decisions, and interactive experiences.',
  },
  {
    path: 'about',
    kind: 'about',
    title: 'About the Studio | Synergy Creations',
    description: 'Meet Synergy Creations, an independent creative technology studio exploring visual craft, interactive engineering, spatial design, and imaginative digital systems.',
  },
  ...projects.map((project) => ({
    ...project,
    kind: 'project',
    path: 'portfolio/' + project.id,
    title: project.title + ' | Project by Synergy Creations',
    description: truncate(project.summary ?? project.title),
  })),
  ...articles.map((article) => ({
    ...article,
    kind: 'article',
    path: 'journal/' + article.id,
    title: article.title + ' | Synergy Creations Journal',
    description: truncate(article.deck ?? article.title),
  })),
];

const organization = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Synergy Creations',
  url: SITE + '/',
  description: 'An independent creative technology studio exploring visual craft, interactive engineering, spatial design, and imaginative digital systems.',
  logo: LOGO,
  founder: {
    '@type': 'Person',
    '@id': SITE + '/#aaron-lemay',
    name: 'Aaron Lemay',
    jobTitle: 'Founder and Creative Director',
    sameAs: [
    'https://github.com/samaelsworkshop86',
    'https://www.shutterstock.com/g/Aaron%2BLemay?rid=217954879',
    'https://stock.adobe.com/contributor/208389053/Aaron',
    ],
  },
  sameAs: [
    'https://github.com/samaelsworkshop86',
    'https://www.shutterstock.com/g/Aaron%2BLemay?rid=217954879',
    'https://stock.adobe.com/contributor/208389053/Aaron',
  ],
  knowsAbout: [
    'Website design and development',
    'Browser games',
    'Interactive 3D models',
    'Creative technology',
    'Digital artwork',
    'AI-assisted creative workflows',
  ],
};

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE + '/',
  name: 'Synergy Creations',
  description: 'An independent creative technology studio. Ideas have no boundaries.',
  publisher: { '@id': ORG_ID },
  inLanguage: 'en-US',
};

function buildBreadcrumbs(route) {
  const items = [{ name: 'Home', item: SITE + '/' }];
  if (route.path.startsWith('portfolio')) {
    items.push({ name: 'Portfolio', item: SITE + '/portfolio' });
  } else if (route.path.startsWith('journal')) {
    items.push({ name: 'Creative Journal', item: SITE + '/journal' });
  }
  if (route.kind === 'project' || route.kind === 'article') {
    items.push({ name: route.title.split(' | ')[0], item: SITE + '/' + route.path });
  } else if (route.kind === 'about') {
    items.push({ name: 'About', item: SITE + '/about' });
  }
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };
}

function buildPageSchema(route) {
  const url = SITE + '/' + route.path;
  const image = route.image ?? DEFAULT_IMAGE;
  const description = truncate(route.description);
  const graph = [organization, website];
  let page;

  if (route.kind === 'home') {
    page = {
      '@type': 'WebPage',
      '@id': url + '#webpage',
      name: route.title,
      description,
      url,
      mainEntity: { '@id': ORG_ID },
      isPartOf: { '@id': WEBSITE_ID },
      inLanguage: 'en-US',
    };
  } else if (route.kind === 'project') {
    page = {
      '@type': 'CreativeWork',
      '@id': url + '#creative-work',
      name: route.title.split(' | ')[0],
      description,
      url,
      image,
      genre: route.category,
      creator: { '@id': ORG_ID },
      isPartOf: { '@id': WEBSITE_ID },
    };
  } else if (route.kind === 'article') {
    page = {
      '@type': 'Article',
      '@id': url + '#article',
      headline: route.title.split(' | ')[0],
      description,
      url,
      image,
      publisher: { '@id': ORG_ID },
      isPartOf: { '@id': WEBSITE_ID },
      articleSection: route.category,
      inLanguage: 'en-US',
    };
  } else if (route.kind === 'collection' || route.kind === 'journal') {
    const collectionItems = (route.kind === 'collection' ? projects : articles).map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.title,
      url: SITE + '/' + (route.kind === 'collection' ? 'portfolio' : 'journal') + '/' + item.id,
    }));
    page = {
      '@type': 'CollectionPage',
      '@id': url + '#webpage',
      name: route.title,
      description,
      url,
      isPartOf: { '@id': WEBSITE_ID },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: collectionItems.length,
        itemListElement: collectionItems,
      },
      inLanguage: 'en-US',
    };
  } else {
    page = {
      '@type': 'AboutPage',
      '@id': url + '#webpage',
      name: route.title,
      description,
      url,
      mainEntity: { '@id': ORG_ID },
      isPartOf: { '@id': WEBSITE_ID },
      inLanguage: 'en-US',
    };
  }

  graph.push(page, buildBreadcrumbs(route));
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

const shell = readFileSync(join(dist, 'index.html'), 'utf8');

function setTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error('Required SEO tag missing from built index.html: ' + pattern);
  return html.replace(pattern, replacement);
}

// Render every route to real HTML at build time. This avoids making search
// engines wait for client-side React execution before seeing the page content.
const viteServer = await createServer({
  root,
  configFile: join(root, 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { default: App } = await viteServer.ssrLoadModule('/src/App.tsx');
  const allRoutes = [homeRoute, ...routes];

  for (const route of allRoutes) {
    const canonical = route.path ? SITE + '/' + route.path : SITE + '/';
    const image = route.image ?? DEFAULT_IMAGE;
    const description = truncate(route.description);
    const initialPath = route.path ? '/' + route.path : '/';
    const renderedPage = renderToString(createElement(App, { initialPath }));
    let html = shell;

    html = setTag(html, /<title>[^<]*<\/title>/, '<title>' + escapeAttr(route.title) + '</title>');
    html = setTag(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, '$1' + escapeAttr(description) + '$2');
    html = setTag(html, /(<meta\s+property="og:title"\s+content=")[^"]*(")/, '$1' + escapeAttr(route.title) + '$2');
    html = setTag(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, '$1' + escapeAttr(description) + '$2');
    html = setTag(html, /(<meta\s+property="og:url"\s+content=")[^"]*(")/, '$1' + canonical + '$2');
    html = setTag(html, /(<meta\s+property="og:image"\s+content=")[^"]*(")/, '$1' + image + '$2');
    html = setTag(html, /(<meta\s+property="og:type"\s+content=")[^"]*(")/, '$1' + (route.kind === 'article' ? 'article' : 'website') + '$2');
    html = setTag(html, /(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, '$1' + escapeAttr(route.title) + '$2');
    html = setTag(html, /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, '$1' + escapeAttr(description) + '$2');
    html = setTag(html, /(<meta\s+name="twitter:image"\s+content=")[^"]*(")/, '$1' + image + '$2');
    html = setTag(html, /(<link\s+rel="canonical"\s+href=")[^"]*(")/, '$1' + canonical + '$2');
    html = setTag(
      html,
      /<script id="site-structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/,
      '<script id="site-structured-data" type="application/ld+json">' + buildPageSchema(route) + '</script>',
    );

    html = html.replace('<div id="root"></div>', '<div id="root">' + renderedPage + '</div>');
    const output = route.path
      ? join(dist, route.path, 'index.html')
      : join(dist, 'index.html');
    mkdirSync(dirname(output), { recursive: true });
    writeFileSync(output, html);
  }
} finally {
  await viteServer.close();
}

// Generate the sitemap from the exact same route registry used for prerendering.
// Do not fabricate lastmod values or add unsupported priority/changefreq hints.
// Trailing slashes: GitHub Pages serves each prerendered route as a directory
// (route/index.html) and 301-redirects the slash-less URL to the slashed one,
// so the sitemap lists the final slashed URLs Google actually crawls.
const sitemapUrls = [SITE + '/', ...routes.map((route) => SITE + '/' + route.path + '/')];
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapUrls.map((url) => '  <url><loc>' + escapeXml(url) + '</loc></url>'),
  '</urlset>',
  '',
].join('\n');
writeFileSync(join(dist, 'sitemap.xml'), sitemap);

console.log(
  'SEO build: prerendered ' + routes.length + ' routes, generated ' + sitemapUrls.length + ' sitemap URLs, and added route-specific JSON-LD.',
);
