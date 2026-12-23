import { ArrowRight } from 'lucide-react';
import {
  BRAND_ASSETS,
  JOURNAL_ARTICLES,
  PORTFOLIO_PROJECTS,
  type JournalArticle,
  type MockupRouteId,
  type PortfolioProject,
} from '../data/presentationData';
import { GoldDiamondKicker, GoldNetworkLines } from '../components/SiteLayout';
import { FramedImage } from '../components/FramedImage';

interface HomePageProps {
  onNavigate: (page: MockupRouteId) => void;
  onSelectProject: (project: PortfolioProject) => void;
  onSelectArticle: (article: JournalArticle) => void;
}

const CAPABILITIES = [
  {
    title: 'Visual Design',
    detail: 'Brand identity, editorial UI/UX, art direction',
  },
  {
    title: 'Games & Interactive Experiences',
    detail: 'Interactive media, spatial prototyping, gameplay systems',
  },
  {
    title: 'Artificial Intelligence',
    detail: 'Generative workflows, research tooling, automation',
  },
  {
    title: 'Website Development',
    detail: 'Custom static-first web architecture, responsive systems',
  },
  {
    title: '3D & Motion',
    detail: 'Hard-surface modeling, studio lighting, real-time visuals',
  },
  {
    title: 'Music & Audio',
    detail: 'Sound design, ambient composition, spatial audio',
  },
  {
    title: 'Digital Art',
    detail: 'Generative studies, vector geometry, visual plates',
  },
  {
    title: 'Experimental Technology',
    detail: 'Physical computing studies, bespoke tools, new mediums',
  },
];

const BEYOND_PREVIEWS = [
  {
    projectId: 'steel-vendetta',
    status: 'In Development · Coming Soon',
    title: 'Steel Vendetta',
    imageSrc: BRAND_ASSETS.steelVendettaPoster,
    description:
      'A vehicular brawl in the browser — armored machines trading machine-gun fire, homing missiles, and napalm across city, residential, industrial, and airport arenas. Drive. Fight. Destroy.',
  },
  {
    projectId: 'iron-tide-model-collection',
    status: 'In Development · Coming Soon',
    title: 'Iron Tide',
    imageSrc: BRAND_ASSETS.ironTidePoster,
    description:
      'A real-time strategy command game for mobile browsers — raise your base, harvest ore, produce armored units, and conquer the territory. Build. Command. Conquer.',
  },
];

export function HomePage({
  onNavigate,
  onSelectProject,
  onSelectArticle,
}: HomePageProps) {
  const featuredProjects = PORTFOLIO_PROJECTS.filter((p) => p.featuredOnHome).slice(0, 3);

  return (
    <>
      {/* Hero Section: Mobile stacks artwork above framed near-black panel; Desktop overlays lower-left panel */}
      <section className="relative border-b border-[#C5AE89]/20 overflow-hidden bg-[#101318]">
        {/* Mobile Hero Artwork */}
        <div className="md:hidden relative h-[280px] bg-[#101318] overflow-hidden">
          <img
            src={BRAND_ASSETS.heroArtwork}
            alt="Dark faceted geometric forms with fine gold network lines and glowing faceted diamond"
            className="w-full h-full object-cover object-[72%_center]"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#101318] via-[#101318]/65 to-transparent"
          />
        </div>

        {/* Desktop Full-Bleed Hero Artwork */}
        <img
          src={BRAND_ASSETS.heroArtwork}
          alt="Dark faceted geometric forms with fine gold network lines and glowing faceted diamond"
          className="hidden md:block absolute inset-0 w-full h-full object-cover object-center"
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#101318] via-[#101318]/25 to-[#101318]/30"
        />

        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 md:min-h-[540px] lg:min-h-[600px] md:flex md:items-end md:pb-12 md:pt-24">
          <div className="-mt-8 md:mt-0 mb-8 md:mb-0 max-w-[490px] bg-[#101318]/94 md:bg-[#101318]/90 backdrop-blur-xs border border-[#222833] md:border-[#C5AE89]/25 p-6 sm:p-8 rounded-sm shadow-2xl">
            <GoldDiamondKicker label="Creative Technology Studio" compact />
            <h1 className="font-editorial text-4xl sm:text-[42px] lg:text-[48px] font-medium text-[#F1EBDD] leading-[1.06] tracking-tight [text-wrap:balance]">
              Ideas have no{' '}
              <em className="italic text-[#C5AE89] font-normal block sm:inline">boundaries.</em>
            </h1>
            <p className="mt-4 text-sm sm:text-[15px] text-[#F1EBDD]/85 leading-relaxed">
              Synergy Creations explores the intersection of creativity, design, technology, and
              imagination. We develop digital experiences, interactive systems, visual works, and
              experimental projects.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="w-full sm:w-auto px-5 py-3 sm:py-2.5 rounded-sm bg-[#C5AE89] text-[#101318] text-xs font-semibold hover:bg-[#d2be9e] transition-colors whitespace-nowrap inline-flex items-center justify-center gap-2"
              >
                Explore Portfolio <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="w-full sm:w-auto px-5 py-3 sm:py-2.5 rounded-sm border border-[#C5AE89]/45 bg-[#101318]/65 text-[#F1EBDD] text-xs font-medium hover:border-[#C5AE89] transition-colors whitespace-nowrap text-center"
              >
                Discover Our Studio
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Creations & Creative Capabilities */}
      <section className="relative py-16 lg:py-24 border-b border-[#222833] overflow-hidden">
        <GoldNetworkLines className="absolute -top-4 right-0 w-[420px] h-[260px] opacity-80" />

        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start min-w-0">
          {/* Featured Creations */}
          <div className="lg:col-span-7 min-w-0">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#F1EBDD] font-medium">
                  Featured <em className="italic text-[#C5AE89] font-normal">Creations</em>
                </h2>
                <p className="font-label text-[11px] tracking-[0.18em] uppercase text-[#91A9C5] mt-1.5">
                  Curated Work · Selected Projects
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="font-label text-[11px] tracking-[0.14em] uppercase text-[#C5AE89] hover:text-[#F1EBDD] transition-colors"
              >
                All Works →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 min-w-0">
              {featuredProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-[#171C24] border border-[#222833] rounded-sm overflow-hidden flex flex-col justify-between group min-w-0"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`View project: ${project.title}`}
                      className="block w-full aspect-[4/3] bg-[#101318] overflow-hidden border-b border-[#222833] cursor-pointer"
                    >
                      {project.imageSrc && (
                        <FramedImage src={project.imageSrc} alt={project.title} fit={project.imageFit} />
                      )}
                    </button>
                    <div className="p-4">
                      <p className="font-label text-[11px] text-[#91A9C5] uppercase tracking-wider">
                        {project.category} · {project.status}
                        {project.isPlaceholder ? ' · Placeholder' : ''}
                      </p>
                      <h3 className="font-editorial text-base text-[#F1EBDD] mt-1.5 font-medium leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-left hover:text-[#C5AE89] transition-colors"
                        >
                          {project.title}
                        </button>
                      </h3>
                      <p className="text-xs text-[#91A9C5] mt-1.5 line-clamp-2 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-4 pb-4 pt-1">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-xs font-medium text-[#C5AE89] hover:text-[#F1EBDD] transition-colors"
                    >
                      View Project →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Creative Capabilities */}
          <div className="lg:col-span-5 min-w-0 lg:pl-8 lg:border-l border-[#222833]">
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#F1EBDD] font-medium">
              Creative <em className="italic text-[#C5AE89] font-normal">Capabilities</em>
            </h2>
            <p className="font-label text-[11px] tracking-[0.18em] uppercase text-[#91A9C5] mt-1.5 mb-7">
              Disciplines &amp; Specialties
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              {CAPABILITIES.map((cap) => (
                <div key={cap.title} className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="inline-block w-1.5 h-1.5 rotate-45 bg-[#C5AE89] shrink-0"
                    />
                    <h3 className="text-xs font-semibold text-[#F1EBDD] leading-tight">
                      {cap.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#91A9C5] leading-relaxed pl-3.5">{cap.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Inside the Creative Process & Beyond the Expected */}
      <section className="py-16 lg:py-20 border-b border-[#222833]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 min-w-0">
          {/* Journal Preview */}
          <div className="lg:col-span-7 min-w-0">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#F1EBDD] font-medium">
                  Latest <em className="italic text-[#C5AE89] font-normal">Creations</em>
                </h2>
                <p className="font-label text-[11px] tracking-[0.18em] uppercase text-[#91A9C5] mt-1.5">
                  Creative Journal · Newest First
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('journal')}
                className="font-label text-[11px] tracking-[0.14em] uppercase text-[#C5AE89] hover:text-[#F1EBDD] transition-colors"
              >
                Open Journal →
              </button>
            </div>

            <div className="space-y-4">
              {JOURNAL_ARTICLES.map((article) => (
                <article key={article.id} className="bg-[#171C24] border border-[#222833] rounded-sm overflow-hidden grid grid-cols-1 sm:grid-cols-12">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    aria-label={`Read article: ${article.title}`}
                    className="sm:col-span-5 aspect-[16/10] sm:aspect-auto bg-[#101318] block w-full cursor-pointer"
                  >
                    {article.imageSrc && (
                      <FramedImage src={article.imageSrc} alt={article.title} fit={article.imageFit} />
                    )}
                  </button>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                    <div>
                      <p className="font-label text-[11px] uppercase tracking-wider text-[#91A9C5]">
                        Journal · {article.date} · {article.readTime}{article.isPlaceholder ? ' · Placeholder' : ''}
                      </p>
                      <h3 className="font-editorial text-lg text-[#F1EBDD] font-medium mt-2 leading-snug">
                        <button type="button" onClick={() => onSelectArticle(article)} className="text-left hover:text-[#C5AE89] transition-colors">
                          {article.title}
                        </button>
                      </h3>
                      <p className="text-sm text-[#91A9C5] mt-2 leading-relaxed">{article.deck}</p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-[#222833] flex items-center justify-between">
                      <button type="button" onClick={() => onSelectArticle(article)} className="text-xs font-medium text-[#C5AE89] hover:text-[#F1EBDD]">
                        Read Article →
                      </button>
                      <span className="font-label text-[11px] text-[#91A9C5]">{article.category}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Beyond the Expected */}
          <div className="lg:col-span-5 min-w-0">
            <div className="mb-6">
              <h2 className="font-editorial text-2xl sm:text-3xl text-[#F1EBDD] font-medium">
                Beyond the <em className="italic text-[#C5AE89] font-normal">Expected</em>
              </h2>
              <p className="font-label text-[11px] tracking-[0.18em] uppercase text-[#91A9C5] mt-1.5">
                Experiments · Prototypes &amp; Concepts
              </p>
            </div>

            <div className="space-y-4">
              {BEYOND_PREVIEWS.map((exp) => {
                const project = PORTFOLIO_PROJECTS.find(
                  (p) => p.id === exp.projectId,
                );
                return (
                  <div
                    key={exp.title}
                    className="bg-[#171C24] border border-[#222833] rounded-sm overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => project && onSelectProject(project)}
                      aria-label={`View project: ${exp.title}`}
                      className="block w-full cursor-pointer"
                    >
                      <FramedImage
                        src={exp.imageSrc}
                        alt={`${exp.title} — Coming Soon`}
                        fit="contain"
                        className="aspect-[16/9] w-full"
                      />
                    </button>
                    <div className="p-5">
                      <p className="font-label text-[11px] uppercase tracking-wider text-[#C5AE89]">
                        {exp.status}
                      </p>
                      <h3 className="font-editorial text-lg text-[#F1EBDD] font-medium mt-1">
                        <button
                          type="button"
                          onClick={() => project && onSelectProject(project)}
                          className="text-left hover:text-[#C5AE89] transition-colors"
                        >
                          {exp.title}
                        </button>
                      </h3>
                      <p className="text-xs text-[#91A9C5] mt-1.5 leading-relaxed">
                        {exp.description}
                      </p>
                      <button
                        type="button"
                        onClick={() => project && onSelectProject(project)}
                        className="mt-3 text-xs font-medium text-[#C5AE89] hover:text-[#F1EBDD]"
                      >
                        View Project →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Studio Introduction */}
      <section className="py-16 lg:py-20 bg-[#13171E]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 min-w-0">
            <GoldDiamondKicker label="Studio Introduction" compact />
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#F1EBDD] font-medium">
              Where ideas become <em className="italic text-[#C5AE89] font-normal">creations.</em>
            </h2>
            <p className="text-sm text-[#91A9C5] mt-3 leading-relaxed max-w-2xl">
              Led by founder and creative director Aaron Lemay, Synergy Creations pairs human authorship
              and final creative authority with specialized AI collaborators for architecture,
              research, and front-end craft.
            </p>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="w-full sm:w-auto px-6 py-3 rounded-sm border border-[#C5AE89]/45 text-xs font-medium text-[#F1EBDD] hover:border-[#C5AE89] transition-colors"
            >
              About the Studio
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
