import { useEffect, useState } from 'react';
import { ArticlePreviewModal, ProjectPreviewModal } from './components/ConceptPreviewModals';
import { SiteLayout } from './components/SiteLayout';
import type { JournalArticle, MockupRouteId, PortfolioProject } from './data/presentationData';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';
import { JournalPage } from './pages/JournalPage';
import { PortfolioPage } from './pages/PortfolioPage';

const PATH_TO_PAGE: Record<string, MockupRouteId> = {
  '/': 'home',
  '/portfolio': 'portfolio',
  '/journal': 'journal',
  '/about': 'about',
};

const PAGE_TO_PATH: Record<MockupRouteId, string> = {
  home: '/',
  portfolio: '/portfolio',
  journal: '/journal',
  about: '/about',
};

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, '');

function getPageFromLocation(): MockupRouteId {
  const fullPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const path = fullPath.startsWith(BASE_PATH)
    ? fullPath.slice(BASE_PATH.length) || '/'
    : fullPath;
  return PATH_TO_PAGE[path] ?? 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<MockupRouteId>(() => getPageFromLocation());
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setActivePage(getPageFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (page: MockupRouteId) => {
    const targetPath = BASE_PATH + PAGE_TO_PATH[page];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <SiteLayout activePage={activePage} onNavigate={handleNavigate}>
        {activePage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProject={setSelectedProject}
            onSelectArticle={setSelectedArticle}
          />
        )}
        {activePage === 'portfolio' && (
          <PortfolioPage onSelectProject={setSelectedProject} />
        )}
        {activePage === 'journal' && (
          <JournalPage
            onNavigate={handleNavigate}
            onSelectArticle={setSelectedArticle}
          />
        )}
        {activePage === 'about' && <AboutPage />}
      </SiteLayout>

      <ProjectPreviewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ArticlePreviewModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </>
  );
}
