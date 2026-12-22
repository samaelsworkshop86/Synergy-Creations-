import { useState } from 'react';
import {
  JOURNAL_ARTICLES,
  JOURNAL_CATEGORIES,
  type JournalArticle,
  type JournalCategory,
  type MockupRouteId,
} from '../data/presentationData';
import { GoldDiamondKicker, GoldNetworkLines } from '../components/SiteLayout';
import { FramedImage } from '../components/FramedImage';

interface JournalPageProps {
  onNavigate: (page: MockupRouteId) => void;
  onSelectArticle: (article: JournalArticle) => void;
}

function ArticleVisual({ article }: { article: JournalArticle }) {
  if (article.imageSrc) {
    return (
      <FramedImage src={article.imageSrc} alt={article.title} fit={article.imageFit} />
    );
  }

  if (article.visualVariant === 'typography') {
    return (
      <div className="w-full h-full bg-[#101318] p-6 flex flex-col justify-between">
        <span className="font-label text-[11px] text-[#C5AE89] uppercase tracking-widest">
          Type Specimen · Contrast 14.2:1
        </span>
        <p className="font-editorial text-2xl italic text-[#F1EBDD] leading-snug">
          Aa Bb Cc — Warm ivory ink calibrated for{' '}
          <span className="text-[#C5AE89]">obsidian</span> canvases.
        </p>
        <span className="font-label text-[11px] text-[#91A9C5]">
          Fraunces · #F1EBDD on #101318
        </span>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#101318] flex items-center justify-center p-4">
      <svg viewBox="0 0 280 180" className="w-full h-full" aria-hidden="true">
        <polygon
          points="140,18 242,90 140,162 38,90"
          fill="none"
          stroke="#C5AE89"
          strokeWidth="1"
        />
        <polygon
          points="140,42 208,90 140,138 72,90"
          fill="none"
          stroke="#91A9C5"
          strokeWidth="0.8"
        />
        <line
          x1="140"
          y1="18"
          x2="140"
          y2="162"
          stroke="#C5AE89"
          strokeWidth="0.6"
          strokeOpacity="0.45"
        />
      </svg>
    </div>
  );
}

export function JournalPage({ onNavigate, onSelectArticle }: JournalPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<JournalCategory>('All');

  const featuredArticle = JOURNAL_ARTICLES.find((a) => a.isFeatured) ?? JOURNAL_ARTICLES[0];
  const galleryArticles = JOURNAL_ARTICLES.filter((a) => {
    if (selectedCategory === 'All') {
      return a.id !== featuredArticle.id;
    }
    return a.category === selectedCategory;
  });

  return (
    <>
      {/* Editorial Magazine Header */}
      <section className="relative pt-12 pb-8 lg:pt-16 lg:pb-10 border-b border-[#C5AE89]/20 overflow-hidden">
        <GoldNetworkLines className="absolute -top-6 right-0 w-[420px] h-[250px] opacity-75" />
        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <GoldDiamondKicker label="Creative Journal · Editorial Magazine" compact />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F1EBDD] tracking-tight">
              Creations &amp;{' '}
              <em className="italic text-[#C5AE89] font-normal">Websites</em>
            </h1>
            <p className="text-xs sm:text-sm text-[#91A9C5] max-w-sm leading-relaxed">
              The websites and creations themselves — what each one is, what it offers, and what you will find inside.
            </p>
          </div>

          <div
            role="group"
            aria-label="Journal categories"
            className="mt-8 flex items-center gap-2 overflow-x-auto lg:flex-wrap no-scrollbar pb-1"
          >
            {JOURNAL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-sm text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#C5AE89] text-[#101318]'
                      : 'bg-[#171C24] text-[#91A9C5] border border-[#222833] hover:text-[#F1EBDD] hover:border-[#C5AE89]/40'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Editorial Story */}
      {selectedCategory === 'All' && (
        <section className="py-10 lg:py-14 border-b border-[#222833]">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
            <article className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#171C24] border border-[#C5AE89]/25 rounded-sm overflow-hidden">
              <a
                href={import.meta.env.BASE_URL + 'journal/' + featuredArticle.id}
                onClick={(e) => { if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); onSelectArticle(featuredArticle); }}
                aria-label={`Read article: ${featuredArticle.title}`}
                className="lg:col-span-7 aspect-[16/10] bg-[#101318] overflow-hidden block w-full cursor-pointer group"
              >
                <ArticleVisual article={featuredArticle} />
              </a>
              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <GoldDiamondKicker
                    label={`Featured Story · ${featuredArticle.category}${featuredArticle.isPlaceholder ? ' · Placeholder' : ''}`}
                    compact
                  />
                  <h2 className="font-editorial text-2xl sm:text-3xl text-[#F1EBDD] font-medium mt-1 leading-snug">
                    {featuredArticle.title}
                  </h2>
                  <p className="text-sm text-[#91A9C5] mt-3.5 leading-relaxed">
                    {featuredArticle.deck}
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-[#222833] space-y-3">
                  <div className="font-label text-xs text-[#91A9C5]">
                    {featuredArticle.date} · {featuredArticle.readTime}{featuredArticle.isPlaceholder ? ' · Placeholder Article' : ''}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('portfolio')}
                      className="text-xs text-[#91A9C5] hover:text-[#F1EBDD] transition-colors text-left"
                    >
                      Related:{' '}
                      <span className="text-[#F1EBDD] underline decoration-[#C5AE89]/50 underline-offset-4">
                        {featuredArticle.relatedProjectTitle}
                      </span>
                    </button>
                    <a
                      href={import.meta.env.BASE_URL + 'journal/' + featuredArticle.id}
                      onClick={(e) => { if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); onSelectArticle(featuredArticle); }}
                      className="text-xs font-medium text-[#C5AE89] hover:text-[#F1EBDD] shrink-0"
                    >
                      Read Article →
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Article Gallery */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 min-w-0">
            {galleryArticles.map((article) => (
              <article
                key={article.id}
                className="bg-[#171C24] border border-[#222833] rounded-sm overflow-hidden flex flex-col justify-between group min-w-0"
              >
                <div>
                  <a
                    href={import.meta.env.BASE_URL + 'journal/' + article.id}
                    onClick={(e) => { if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); onSelectArticle(article); }}
                    aria-label={`Read article: ${article.title}`}
                    className="block w-full aspect-[16/9] bg-[#101318] overflow-hidden border-b border-[#222833] cursor-pointer"
                  >
                    <ArticleVisual article={article} />
                  </a>
                  <div className="p-6">
                    <p className="font-label text-[11px] text-[#91A9C5] uppercase tracking-wider">
                      {article.category} · {article.date} · {article.readTime}{article.isPlaceholder ? ' · Placeholder Article' : ''}
                    </p>
                    <h3 className="font-editorial text-xl sm:text-2xl text-[#F1EBDD] font-medium mt-2 leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#91A9C5] mt-2.5 leading-relaxed">
                      {article.deck}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 border-t border-[#222833]/70 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('portfolio')}
                    className="text-xs text-[#91A9C5] hover:text-[#F1EBDD] transition-colors text-left"
                  >
                    Related:{' '}
                    <span className="text-[#F1EBDD]">{article.relatedProjectTitle}</span>
                  </button>
                  <a
                    href={import.meta.env.BASE_URL + 'journal/' + article.id}
                    onClick={(e) => { if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); onSelectArticle(article); }}
                    className="text-xs font-medium text-[#C5AE89] hover:text-[#F1EBDD] shrink-0"
                  >
                    Read →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
