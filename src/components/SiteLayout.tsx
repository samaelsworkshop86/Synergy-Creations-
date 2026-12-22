import { useEffect, useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import {
  BRAND_ASSETS,
  MOCKUP_NAV_DESTINATIONS,
  PLACEHOLDER_SOCIALS,
  type MockupRouteId,
} from '../data/presentationData';

export function GoldDiamondKicker({
  label,
  compact = false,
}: {
  label: string;
  compact?: boolean;
}) {
  return (
    <div className={`inline-flex items-center gap-2 ${compact ? 'mb-2.5' : 'mb-3.5'}`}>
      <span
        aria-hidden="true"
        className="inline-block w-2 h-2 rotate-45 bg-[#C5AE89] shrink-0"
      />
      <span
        className={`font-label uppercase text-[#C5AE89] ${
          compact ? 'text-[11px] tracking-[0.2em]' : 'text-[11px] tracking-[0.22em]'
        }`}
      >
        {label}
      </span>
    </div>
  );
}

export function GoldNetworkLines({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 260"
      className={`pointer-events-none select-none ${className}`}
    >
      <g stroke="#C5AE89" strokeWidth="0.65" strokeOpacity="0.22" fill="none">
        <line x1="20" y1="18" x2="210" y2="95" />
        <line x1="210" y1="95" x2="405" y2="28" />
        <line x1="210" y1="95" x2="365" y2="180" />
        <line x1="210" y1="95" x2="115" y2="235" />
        <line x1="20" y1="18" x2="115" y2="235" />
        <line x1="405" y1="28" x2="365" y2="180" />
        <line x1="285" y1="10" x2="365" y2="180" />
        <line x1="150" y1="14" x2="290" y2="245" />
        <polygon points="210,58 248,95 210,132 172,95" strokeOpacity="0.32" />
      </g>
    </svg>
  );
}

interface SiteHeaderProps {
  activePage: MockupRouteId;
  onNavigate: (page: MockupRouteId) => void;
}

export function SiteHeader({ activePage, onNavigate }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const siteHref = (path: string) => import.meta.env.BASE_URL + path.replace(/^\/+/, '');

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: MockupRouteId) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 w-full bg-[#101318]/92 backdrop-blur-md border-b border-[#C5AE89]/25">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-[72px] flex items-center justify-between gap-4">
        <a
          href={siteHref("/")}
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex items-center gap-3 shrink-0 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5AE89] rounded-sm"
        >
          <img
            src={BRAND_ASSETS.logoSymbol}
            alt="Synergy Creations logo"
            className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <div className="min-w-0">
            <span className="font-editorial text-sm sm:text-[15px] tracking-[0.2em] uppercase text-[#F1EBDD] block leading-none whitespace-nowrap">
              Synergy
            </span>
            <span className="font-editorial text-[11px] tracking-[0.26em] uppercase text-[#F1EBDD]/90 block mt-1 leading-none whitespace-nowrap">
              Creations
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
          {MOCKUP_NAV_DESTINATIONS.map((item) => {
            const isActive = item.id === activePage;
            return (
              <a
                key={item.id}
                href={siteHref(item.route)}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative py-1.5 text-xs font-medium tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5AE89] rounded-sm ${
                  isActive ? 'text-[#F1EBDD]' : 'text-[#91A9C5] hover:text-[#F1EBDD]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C5AE89]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="md:hidden w-10 h-10 flex items-center justify-center bg-[#171C24] border border-[#C5AE89]/30 text-[#F1EBDD] hover:text-[#C5AE89] hover:border-[#C5AE89]/60 transition-colors rounded-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5AE89]"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#222833] bg-[#101318] px-4 py-4 space-y-1.5 max-h-[calc(100vh-72px)] overflow-y-auto"
        >
          {MOCKUP_NAV_DESTINATIONS.map((item) => {
            const isActive = item.id === activePage;
            return (
              <a
                key={item.id}
                href={siteHref(item.route)}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`block px-3.5 py-3 rounded-sm text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#171C24] text-[#C5AE89] border border-[#C5AE89]/30'
                    : 'text-[#F1EBDD]/85 hover:bg-[#171C24] hover:text-[#F1EBDD]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}

interface SiteFooterProps {
  activePage: MockupRouteId;
  onNavigate: (page: MockupRouteId) => void;
}

export function SiteFooter({ activePage, onNavigate }: SiteFooterProps) {
  const siteHref = (path: string) => import.meta.env.BASE_URL + path.replace(/^\/+/, '');
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: MockupRouteId) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="bg-[#101318] border-t border-[#C5AE89]/25">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-3 min-w-0">
            <a
              href={siteHref("/")}
              onClick={(e) => handleLinkClick(e, 'home')}
              className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5AE89] rounded-sm"
            >
              <img
                src={BRAND_ASSETS.logoSymbol}
                alt="Synergy Creations logo"
                className="w-8 h-8 object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="font-editorial text-sm tracking-[0.2em] uppercase text-[#F1EBDD]">
                  Synergy Creations
                </p>
                <p className="font-editorial italic text-xs text-[#C5AE89] mt-0.5">
                  Where ideas become creations.
                </p>
              </div>
            </a>
            <p className="font-label text-[11px] tracking-[0.16em] uppercase text-[#91A9C5] pt-1">
              IDEAS HAVE NO BOUNDARIES.
            </p>
          </div>

          <div className="md:col-span-3 min-w-0">
            <p className="font-label text-[11px] uppercase tracking-[0.18em] text-[#C5AE89] mb-3">
              Navigation
            </p>
            <ul className="space-y-2">
              {MOCKUP_NAV_DESTINATIONS.map((item) => {
                const isActive = item.id === activePage;
                return (
                  <li key={item.id}>
                    <a
                      href={siteHref(item.route)}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      className={`text-xs uppercase tracking-[0.12em] transition-colors ${
                        isActive
                          ? 'text-[#C5AE89] font-medium'
                          : 'text-[#F1EBDD]/85 hover:text-[#C5AE89]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="md:col-span-4 min-w-0">
            <p className="font-label text-[11px] uppercase tracking-[0.18em] text-[#C5AE89] mb-3">
              Connect (Placeholders)
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs text-[#F1EBDD]/85">
              {PLACEHOLDER_SOCIALS.map((s) => (
                <li key={s.channel} className="min-w-0">
                  <span className="block font-medium">{s.channel}</span>
                  <span className="font-label text-[11px] text-[#91A9C5]">Placeholder</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-[#222833] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-label text-[11px] tracking-[0.14em] uppercase text-[#91A9C5]">
          <span>Synergy Creations · Creative Technology Studio</span>
          <span>Where ideas become creations.</span>
        </div>
      </div>
    </footer>
  );
}

interface SiteLayoutProps {
  activePage: MockupRouteId;
  onNavigate: (page: MockupRouteId) => void;
  children: ReactNode;
}

export function SiteLayout({ activePage, onNavigate, children }: SiteLayoutProps) {
  // Image protection: block the right-click / long-press save menu on images.
  useEffect(() => {
    const blockImageMenu = (e: Event) => {
      if ((e.target as HTMLElement).tagName === 'IMG') e.preventDefault();
    };
    document.addEventListener('contextmenu', blockImageMenu);
    document.addEventListener('dragstart', blockImageMenu);
    return () => {
      document.removeEventListener('contextmenu', blockImageMenu);
      document.removeEventListener('dragstart', blockImageMenu);
    };
  }, []);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#101318] text-[#F1EBDD] flex flex-col">
      <SiteHeader activePage={activePage} onNavigate={onNavigate} />
      <main className="flex-1 w-full min-w-0 pt-[72px]">{children}</main>
      <SiteFooter activePage={activePage} onNavigate={onNavigate} />
    </div>
  );
}
