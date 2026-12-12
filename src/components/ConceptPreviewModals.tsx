import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { JournalArticle, PortfolioProject } from '../data/presentationData';

interface ProjectPreviewModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectPreviewModal({ project, onClose }: ProjectPreviewModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 bg-[#101318]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#171C24] border border-[#C5AE89]/30 rounded-sm overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#222833] flex items-center justify-between gap-4">
          <span className="font-label text-xs text-[#C5AE89] uppercase tracking-wider">
            {project.category} · {project.status}{project.isPlaceholder ? ' · Placeholder Concept' : ''}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="p-1.5 rounded-md text-[#91A9C5] hover:text-[#F1EBDD] hover:bg-[#222833] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5 max-h-[80vh] overflow-y-auto">
          {project.imageSrc && (
            <div className="aspect-[16/10] bg-[#101318] rounded-xl overflow-hidden border border-[#222833]">
              <img
                src={project.imageSrc}
                alt={project.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          {project.gallery && project.gallery.length > 0 && (
            <div>
              <p className="font-label text-[11px] uppercase tracking-wider text-[#C5AE89] mb-2">
                Gallery
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {project.gallery.map((item) => (
                  <figure key={item.caption} className="space-y-1.5">
                    <div className="aspect-[4/3] bg-[#101318] rounded-lg overflow-hidden border border-[#222833]">
                      <img
                        src={item.src}
                        alt={item.caption}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <figcaption className="font-label text-[11px] text-[#91A9C5]">
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 id="project-modal-title" className="font-editorial text-2xl text-[#F1EBDD] font-medium">
              {project.title}
            </h3>
            <p className="font-label text-xs text-[#91A9C5] mt-1">{project.metaDetail}</p>
            <p className="text-sm text-[#F1EBDD]/90 mt-3 leading-relaxed">{project.summary}</p>
            <p className="text-xs text-[#91A9C5] mt-2 leading-relaxed">{project.disciplineNote}</p>
          </div>

          <div className="pt-4 border-t border-[#222833]">
            <p className="font-label text-[11px] uppercase tracking-wider text-[#C5AE89] mb-2">
              Scope &amp; Deliverables
            </p>
            <ul className="space-y-1.5 text-xs text-[#F1EBDD]/85">
              {project.deliverables.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ArticlePreviewModalProps {
  article: JournalArticle | null;
  onClose: () => void;
}

export function ArticlePreviewModal({ article, onClose }: ArticlePreviewModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      className="fixed inset-0 z-50 bg-[#101318]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#171C24] border border-[#C5AE89]/30 rounded-sm overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#222833] flex items-center justify-between gap-4">
          <span className="font-label text-xs text-[#C5AE89] uppercase tracking-wider">
            {article.category} · {article.date} · {article.readTime} · Placeholder Article
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article preview"
            className="p-1.5 rounded-md text-[#91A9C5] hover:text-[#F1EBDD] hover:bg-[#222833] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5 max-h-[80vh] overflow-y-auto">
          {article.imageSrc && (
            <div className="aspect-[16/9] bg-[#101318] rounded-xl overflow-hidden border border-[#222833]">
              <img
                src={article.imageSrc}
                alt={article.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          <div>
            <h3 id="article-modal-title" className="font-editorial text-2xl text-[#F1EBDD] font-medium leading-snug">
              {article.title}
            </h3>
            <p className="text-sm text-[#91A9C5] mt-2 leading-relaxed">{article.deck}</p>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#222833] text-sm text-[#F1EBDD]/90 leading-relaxed max-w-[65ch]">
            {article.excerptParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="pt-4 border-t border-[#222833] font-label text-xs text-[#91A9C5]">
            Related Portfolio Concept:{' '}
            <span className="text-[#C5AE89]">{article.relatedProjectTitle}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
