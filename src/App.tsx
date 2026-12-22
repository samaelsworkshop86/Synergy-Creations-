import { useEffect, useState } from 'react';
import { SiteLayout } from './components/SiteLayout';
import {
  JOURNAL_ARTICLES,
  PORTFOLIO_PROJECTS,
  type JournalArticle,
  type MockupRouteId,
  type PortfolioProject,
} from './data/presentationData';
import { AboutPage } from './pages/AboutPage';
import { ArticleDetailPage, ProjectDetailPage } from './pages/DetailPages';
import { HomePage } from './pages/HomePage';
import { JournalPage } from './pages/JournalPage';
import { PortfolioPage } from './pages/PortfolioPage';

const PAGE_TO_PATH: Record<MockupRouteId, string> = {
  home: '/',
  portfolio: '/portfolio',
  journal: '/journal',
  about: '/about',
};

const PAGE_TITLES: Record<MockupRouteId, string> = {
  home: 'Synergy Creations',
  portfolio: 'Portfolio — Synergy Creations',
  journal: 'Creative Journal — Synergy Creations',
  about: 'About — Synergy Creations',
};

// Descriptions reuse copy already on each page; nothing new is invented here.
const PAGE_DESCRIPTIONS: Record<MockupRouteId, string> = {
  home: 'Synergy Creations is an independent creative technology studio exploring visual craft, interactive engineering, and imaginative digital systems. Ideas have no boundaries.',
  portfolio:
    'Real creations across websites, games, and 3D modeling — built by Aaron, Orin, and Johnny Five together.',
  journal:
    'Process, research, and studio notes from Synergy Creations — how real projects were built, verified, and shipped.',
  about:
    'Where ideas become creations — guided by human direction. The studio, its philosophy, and how Aaron, Orin, and Johnny Five work together.',
};

const SITE_ORIGIN = 'https://samaelsworkshop86.github.io/Synergy-Creations-';
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/assets/aistudio/hero-artwork_d64c88b4.jpg`;

function truncateDescription(text: string): string {
  return text.length <= 160 ? text : `${text.slice(0, 157).trimEnd()}…`;
}

function setMeta(selector: string, attribute: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attribute, value);
}

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, '');

type Route =
  | { kind: 'page'; page: MockupRouteId }
  | { kind: 'project'; project: PortfolioProject }
  | { kind: 'article'; article: JournalArticle };

function getRouteFromLocation(): Route {
  const fullPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const path = fullPath.startsWith(BASE_PATH)
    ? fullPath.slice(BASE_PATH.length) || '/'
    : fullPath;

  const projectMatch = path.match(/^\/portfolio\/(.+)$/);
  if (projectMatch) {
    const project = PORTFOLIO_PROJECTS.find((p) => p.id === projectMatch[1]);
    if (project) return { kind: 'project', project };
    return { kind: 'page', page: 'portfolio' };
  }
  const articleMatch = path.match(/^\/journal\/(.+)$/);
  if (articleMatch) {
    const article = JOURNAL_ARTICLES.find((a) => a.id === articleMatch[1]);
    if (article) return { kind: 'article', article };
    return { kind: 'page', page: 'journal' };
  }
  const page = (Object.keys(PAGE_TO_PATH) as MockupRouteId[]).find(
    (key) => PAGE_TO_PATH[key] === path,
  );
  return { kind: 'page', page: page ?? 'home' };
}

export default function App({ initialPath }: { initialPath?: string } = {}) {
  // initialPath enables deterministic static rendering during the production build.
  // In the browser, the current URL remains the source of truth.
  const [route, setRoute] = useState<Route>(() =>
    getRouteFromPathname(initialPath ?? window.location.pathname),
  );

  useEffect(() => {
    const onPopState = () => setRoute(getRouteFromPathname(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    // Route metadata. Static per-route HTML is generated at build time by
    // scripts/prerender-meta.mjs for crawlers/social previews; this keeps
    // the same values correct during client-side navigation.
    const title =
      route.kind === 'project'
        ? `${route.project.title} — Synergy Creations`
        : route.kind === 'article'
          ? `${route.article.title} — Synergy Creations`
          : PAGE_TITLES[route.page];
    const description = truncateDescription(
      route.kind === 'project'
        ? route.project.summary
        : route.kind === 'article'
          ? route.article.deck
          : PAGE_DESCRIPTIONS[route.page],
    );
    const path =
      route.kind === 'project'
        ? `/portfolio/${route.project.id}`
        : route.kind === 'article'
          ? `/journal/${route.article.id}`
          : PAGE_TO_PATH[route.page];
    const canonical = path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
    const imageSrc =
      route.kind === 'project'
        ? route.project.imageSrc
        : route.kind === 'article'
          ? route.article.imageSrc
          : undefined;
    const ogImage = imageSrc
      ? imageSrc.startsWith('http')
        ? imageSrc
        : `https://samaelsworkshop86.github.io${imageSrc.startsWith('/') ? '' : '/'}${imageSrc}`
      : DEFAULT_OG_IMAGE;

    document.title = title;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', canonical);
    setMeta('meta[property="og:image"]', 'content', ogImage);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('meta[name="twitter:image"]', 'content', ogImage);
    setMeta('link[rel="canonical"]', 'href', canonical);
  }, [route]);

  const goTo = (path: string, next: Route) => {
    const targetPath = BASE_PATH + path;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(next);
    window.scrollTo({ top: 0 });
  };

  const handleNavigate = (page: MockupRouteId) =>
    goTo(PAGE_TO_PATH[page], { kind: 'page', page });
  const handleOpenProject = (project: PortfolioProject) =>
    goTo(`/portfolio/${project.id}`, { kind: 'project', project });
  const handleOpenArticle = (article: JournalArticle) =>
    goTo(`/journal/${article.id}`, { kind: 'article', article });

  const activePage: MockupRouteId =
    route.kind === 'project'
      ? 'portfolio'
      : route.kind === 'article'
        ? 'journal'
        : route.page;

  return (
    <SiteLayout activePage={activePage} onNavigate={handleNavigate}>
      {route.kind === 'project' && (
        <ProjectDetailPage
          project={route.project}
          onNavigate={handleNavigate}
          onOpenProject={handleOpenProject}
          onOpenArticle={handleOpenArticle}
        />
      )}
      {route.kind === 'article' && (
        <ArticleDetailPage
          article={route.article}
          onNavigate={handleNavigate}
          onOpenProject={handleOpenProject}
          onOpenArticle={handleOpenArticle}
        />
      )}
      {route.kind === 'page' && route.page === 'home' && (
        <HomePage
          onNavigate={handleNavigate}
          onSelectProject={handleOpenProject}
          onSelectArticle={handleOpenArticle}
        />
      )}
      {route.kind === 'page' && route.page === 'portfolio' && (
        <PortfolioPage onSelectProject={handleOpenProject} />
      )}
      {route.kind === 'page' && route.page === 'journal' && (
        <JournalPage
          onNavigate={handleNavigate}
          onSelectArticle={handleOpenArticle}
        />
      )}
      {route.kind === 'page' && route.page === 'about' && <AboutPage />}
    </SiteLayout>
  );
}
