import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  JOURNAL_ARTICLES,
  PORTFOLIO_PROJECTS,
  type JournalArticle,
  type MockupRouteId,
  type PortfolioProject,
} from '../data/presentationData';
import { GoldDiamondKicker } from '../components/SiteLayout';

interface DetailNavProps {
  onNavigate: (page: MockupRouteId) => void;
  onOpenProject: (project: PortfolioProject) => void;
  onOpenArticle: (article: JournalArticle) => void;
}

function GalleryLightbox({
  images,
  index,
  onClose,
  onIndex,
}: {
  images: { src: string; caption: string }[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // On open: remember the invoking control, move focus into the dialog,
  // lock background scroll. On close: restore scroll and return focus to
  // the invoking control so keyboard users land where they left off.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (images.length > 1 && e.key === 'ArrowRight')
        onIndex((index + 1) % images.length);
      if (images.length > 1 && e.key === 'ArrowLeft')
        onIndex((index - 1 + images.length) % images.length);
      if (e.key === 'Tab' && dialogRef.current) {
        // Focus trap: keep Tab / Shift+Tab cycling inside the dialog.
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || !dialogRef.current.contains(active))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (active === last || !dialogRef.current.contains(active))) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, images.length, onClose, onIndex]);

  const current = images[index];
  if (!current) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Large view: ${current.caption}`}
      className="fixed inset-0 z-[60] bg-[#101318]/95 flex flex-col items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Close large view"
        className="absolute top-4 right-4 p-2 rounded-md text-[#F1EBDD] hover:bg-[#222833] transition-colors"
        onClick={onClose}
      >
        <X className="w-6 h-6" />
      </button>
      <img
        src={current.src}
        alt={current.caption}
        className="max-w-full max-h-[82vh] object-contain rounded-lg border border-[#C5AE89]/30"
        draggable={false}
        decoding="async"
        referrerPolicy="no-referrer"
        onClick={(e) => e.stopPropagation()}
      />
      <div
        className="mt-4 flex items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 1 && (
          <button
            type="button"
            aria-label="Previous image"
            className="p-2 rounded-md text-[#C5AE89] hover:bg-[#222833] transition-colors"
            onClick={() => onIndex((index - 1 + images.length) % images.length)}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}
        <span className="font-label text-sm text-[#F1EBDD] uppercase tracking-wider text-center">
          {current.caption}
          {images.length > 1 && ` · ${index + 1} / ${images.length}`}
        </span>
        {images.length > 1 && (
          <button
            type="button"
            aria-label="Next image"
            className="p-2 rounded-md text-[#C5AE89] hover:bg-[#222833] transition-colors"
            onClick={() => onIndex((index + 1) % images.length)}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>
    </div>
  );
}

export function ProjectDetailPage({
  project,
  onNavigate,
  onOpenArticle,
}: { project: PortfolioProject } & DetailNavProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const images = [
    ...(project.imageSrc
      ? [{ src: project.imageSrc, caption: project.title }]
      : []),
    ...(project.gallery ?? []),
  ];
  const relatedArticle = JOURNAL_ARTICLES.find(
    (a) => a.relatedProjectTitle === project.title && !a.isPlaceholder,
  );

  return (
    <section className="py-10 lg:py-16">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={() => onNavigate('portfolio')}
          className="font-label text-[11px] tracking-[0.14em] uppercase text-[#C5AE89] hover:text-[#F1EBDD] transition-colors"
        >
          ← Portfolio
        </button>

        <div className="mt-6">
          <GoldDiamondKicker
            label={`${project.category} · ${project.status}${project.isPlaceholder ? ' · Placeholder' : ''}`}
            compact
          />
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F1EBDD] tracking-tight leading-tight">
            {project.title}
          </h1>
          <p className="font-label text-xs text-[#91A9C5] mt-3">
            {project.metaDetail}
          </p>
        </div>

        {project.imageSrc && (
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            aria-label={`View larger image of ${project.title}`}
            className="block w-full mt-8 aspect-[16/10] bg-[#101318] rounded-xl overflow-hidden border border-[#222833] cursor-zoom-in"
          >
            <img
              src={project.imageSrc}
              alt={project.title}
              className="w-full h-full object-cover"
              draggable={false}
              referrerPolicy="no-referrer"
            />
          </button>
        )}

        <div className="mt-8 max-w-[70ch] space-y-4">
          <p className="text-base sm:text-lg text-[#F1EBDD]/95 leading-relaxed">
            {project.summary}
          </p>
          <p className="text-sm sm:text-base text-[#91A9C5] leading-relaxed">
            {project.disciplineNote}
          </p>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-2 px-5 py-3 rounded-md bg-[#C5AE89] text-[#101318] text-sm font-semibold hover:bg-[#d8c29e] transition-colors"
            >
              Visit Live Site ↗
            </a>
          )}
        </div>

        {project.gallery && project.gallery.length > 0 && (
          <div className="mt-12">
            <p className="font-label text-[11px] uppercase tracking-wider text-[#C5AE89] mb-3">
              Gallery
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {project.gallery.map((item, idx) => (
                <figure key={item.caption} className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(idx + (project.imageSrc ? 1 : 0))
                    }
                    aria-label={`View larger image: ${item.caption}`}
                    className="block w-full aspect-[4/3] bg-[#101318] rounded-lg overflow-hidden border border-[#222833] cursor-zoom-in"
                  >
                    <img
                      src={item.src}
                      alt={item.caption}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      draggable={false}
                      referrerPolicy="no-referrer"
                    />
                  </button>
                  <figcaption className="font-label text-[11px] text-[#91A9C5]">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12 pt-6 border-t border-[#222833] grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <p className="font-label text-[11px] uppercase tracking-wider text-[#C5AE89] mb-2">
              Scope &amp; Deliverables
            </p>
            <ul className="space-y-1.5 text-sm text-[#F1EBDD]/85">
              {project.deliverables.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
          </div>
          {relatedArticle && (
            <div>
              <p className="font-label text-[11px] uppercase tracking-wider text-[#C5AE89] mb-2">
                From the Creative Journal
              </p>
              <button
                type="button"
                onClick={() => onOpenArticle(relatedArticle)}
                className="text-left font-editorial text-lg text-[#F1EBDD] hover:text-[#C5AE89] transition-colors leading-snug"
              >
                {relatedArticle.title} →
              </button>
            </div>
          )}
        </div>
      </div>

      {lightboxIndex !== null && (
        <GalleryLightbox
          images={images}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onIndex={setLightboxIndex}
        />
      )}
    </section>
  );
}

export function ArticleDetailPage({
  article,
  onNavigate,
  onOpenProject,
}: { article: JournalArticle } & DetailNavProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const relatedProject = PORTFOLIO_PROJECTS.find(
    (p) => p.title === article.relatedProjectTitle,
  );

  return (
    <section className="py-10 lg:py-16">
      <div className="max-w-[860px] mx-auto px-4 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={() => onNavigate('journal')}
          className="font-label text-[11px] tracking-[0.14em] uppercase text-[#C5AE89] hover:text-[#F1EBDD] transition-colors"
        >
          ← Creative Journal
        </button>

        <div className="mt-6">
          <GoldDiamondKicker
            label={`${article.category} · ${article.date} · ${article.readTime}${article.isPlaceholder ? ' · Placeholder Article' : ''}`}
            compact
          />
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F1EBDD] tracking-tight leading-tight">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg text-[#91A9C5] mt-4 leading-relaxed">
            {article.deck}
          </p>
        </div>

        {article.imageSrc && (
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`View larger image for ${article.title}`}
            className="block w-full mt-8 aspect-[16/9] bg-[#101318] rounded-xl overflow-hidden border border-[#222833] cursor-zoom-in"
          >
            <img
              src={article.imageSrc}
              alt={article.title}
              className="w-full h-full object-cover"
              draggable={false}
              referrerPolicy="no-referrer"
            />
          </button>
        )}

        <div className="mt-8 space-y-5 text-base sm:text-lg text-[#F1EBDD]/92 leading-relaxed max-w-[68ch]">
          {article.excerptParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {article.liveUrl && (
          <div className="mt-10">
            <a
              href={article.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#C5AE89] text-[#101318] text-sm font-semibold hover:bg-[#d8c29e] transition-colors"
            >
              Visit Live Site ↗
            </a>
          </div>
        )}

        <div className="mt-12 pt-6 border-t border-[#222833] font-label text-xs text-[#91A9C5]">
          {article.isPlaceholder ? 'Related Portfolio Concept' : 'Related Project'}:{' '}
          {relatedProject ? (
            <button
              type="button"
              onClick={() => onOpenProject(relatedProject)}
              className="text-[#C5AE89] hover:text-[#F1EBDD] transition-colors uppercase tracking-wider"
            >
              {article.relatedProjectTitle} →
            </button>
          ) : (
            <span className="text-[#C5AE89]">{article.relatedProjectTitle}</span>
          )}
        </div>
      </div>

      {lightboxOpen && article.imageSrc && (
        <GalleryLightbox
          images={[{ src: article.imageSrc, caption: article.title }]}
          index={0}
          onClose={() => setLightboxOpen(false)}
          onIndex={() => undefined}
        />
      )}
    </section>
  );
}
