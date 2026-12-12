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

export default function App() {
  const [route, setRoute] = useState<Route>(() => getRouteFromLocation());

  useEffect(() => {
    const onPopState = () => setRoute(getRouteFromLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title =
      route.kind === 'project'
        ? `${route.project.title} — Synergy Creations`
        : route.kind === 'article'
          ? `${route.article.title} — Synergy Creations`
          : PAGE_TITLES[route.page];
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
