import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/presentationData';
import { GoldDiamondKicker, GoldNetworkLines } from '../components/SiteLayout';

interface PortfolioPageProps {
  onSelectProject: (project: PortfolioProject) => void;
}

function ProjectVisualPreview({ project }: { project: PortfolioProject }) {
  if (project.imageSrc && project.visualKind !== 'music-audio') {
    return (
      <div className="aspect-[4/3] bg-[#101318] overflow-hidden border-b border-[#222833]">
        <img
          src={project.imageSrc}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          loading="lazy"
          draggable={false}
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  if (project.visualKind === 'music-audio' && project.imageSrc) {
    return (
      <div className="aspect-[4/3] bg-[#101318] p-4 flex flex-col justify-between border-b border-[#222833]">
        <div className="flex items-center gap-3.5">
          <img
            src={project.imageSrc}
            alt={project.title}
            className="w-20 h-20 rounded-sm object-cover border border-[#C5AE89]/25 shrink-0"
            referrerPolicy="no-referrer"
          />
          <div className="min-w-0">
            <p className="font-label text-[10px] text-[#C5AE89] uppercase tracking-wider">
              Audio Release Concept
            </p>
            <p className="font-editorial text-sm text-[#F1EBDD] truncate mt-0.5">
              01. Basalt Resonance
            </p>
            <p className="font-label text-[11px] text-[#91A9C5] mt-1 tabular-nums">
              05:42 · 74 BPM · 24-bit WAV
            </p>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-[#222833] flex items-center gap-2.5">
          <Volume2 className="w-3.5 h-3.5 text-[#C5AE89] shrink-0" />
          <div className="flex-1 flex items-end gap-1 h-6" aria-hidden="true">
            {[35, 62, 48, 84, 95, 58, 70, 42, 76, 88, 52, 64, 38, 72, 90, 46, 60, 32].map(
              (h, idx) => (
                <span
                  key={idx}
                  className="flex-1 rounded-xs bg-[#C5AE89]/55"
                  style={{ height: `${h}%` }}
                />
              ),
            )}
          </div>
        </div>
      </div>
    );
  }

  if (project.visualKind === 'website-ui') {
    return (
      <div className="aspect-[4/3] bg-[#101318] p-4 flex flex-col justify-between border-b border-[#222833]">
        <div className="bg-[#171C24] border border-[#222833] rounded-sm overflow-hidden h-full flex flex-col">
          <div className="px-3 py-1.5 bg-[#13171E] border-b border-[#222833] flex items-center justify-between">
            <span className="font-label text-[9px] text-[#91A9C5]">kestrel.archive</span>
            <span className="font-label text-[9px] text-[#C5AE89]">Browser View</span>
          </div>
          <div className="p-3.5 flex-1 grid grid-cols-12 gap-3 items-center">
            <div className="col-span-7 space-y-2">
              <div className="font-label text-[8px] uppercase tracking-wider text-[#C5AE89]">
                Monograph IV
              </div>
              <div className="font-editorial text-sm text-[#F1EBDD] leading-tight">
                Stone &amp; Timber Spatial Index
              </div>
              <div className="h-[1px] w-14 bg-[#C5AE89]/40" />
              <div className="space-y-1">
                <div className="h-1.5 w-full bg-[#222833]" />
                <div className="h-1.5 w-4/5 bg-[#222833]" />
              </div>
            </div>
            <div className="col-span-5 h-full bg-[#101318] border border-[#222833] p-2 flex flex-col justify-between">
              <div className="w-full flex-1 bg-gradient-to-br from-[#222833] via-[#171C24] to-[#101318] border border-[#C5AE89]/25" />
              <span className="font-label text-[8px] text-[#91A9C5] mt-1.5">Plate 04</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualKind === 'digital-vector') {
    return (
      <div className="aspect-[4/3] bg-[#101318] relative overflow-hidden border-b border-[#222833] flex items-center justify-center">
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="240" fill="#101318" />
          {[0, 1, 2, 3].map((step) => {
            const inset = step * 22;
            return (
              <polygon
                key={step}
                points={`160,${20 + inset} ${290 - inset * 1.3},120 160,${220 - inset} ${30 + inset * 1.3},120`}
                fill="none"
                stroke={step % 2 === 0 ? '#C5AE89' : '#91A9C5'}
                strokeWidth="0.9"
                strokeOpacity={0.75 - step * 0.12}
              />
            );
          })}
          <line x1="160" y1="12" x2="160" y2="228" stroke="#C5AE89" strokeWidth="0.6" strokeOpacity="0.4" />
          <line x1="20" y1="120" x2="300" y2="120" stroke="#91A9C5" strokeWidth="0.6" strokeOpacity="0.4" />
        </svg>
      </div>
    );
  }

  if (project.visualKind === 'app-tool-ui') {
    return (
      <div className="aspect-[4/3] bg-[#101318] p-4 border-b border-[#222833]">
        <div className="h-full bg-[#171C24] border border-[#222833] rounded-sm p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between font-label text-[9px] text-[#91A9C5] border-b border-[#222833] pb-2">
            <span>Cadence Grid Inspector</span>
            <span className="text-[#C5AE89]">AA 14.2:1</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 my-2 flex-1">
            {[1, 2, 3, 4].map((col) => (
              <div
                key={col}
                className="bg-[#101318] border border-[#222833] p-1.5 flex flex-col justify-between"
              >
                <span className="font-label text-[8px] text-[#91A9C5]">C0{col}</span>
                <div className="h-1 bg-[#C5AE89]/55 w-full" />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between font-label text-[9px] text-[#91A9C5]">
            <span>Baseline 8px</span>
            <span>Measure 68ch</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualKind === 'kinetic-object') {
    return (
      <div className="aspect-[4/3] bg-[#101318] border-b border-[#222833] flex items-center justify-center p-4">
        <svg viewBox="0 0 320 220" className="w-full h-full" aria-hidden="true">
          <rect x="24" y="20" width="272" height="180" fill="#13171E" stroke="#222833" strokeWidth="1" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect
              key={i}
              x={52 + i * 32}
              y={54 + (i % 2) * 16}
              width="20"
              height={110 - (i % 3) * 18}
              fill="#171C24"
              stroke="#C5AE89"
              strokeWidth="0.8"
              strokeOpacity="0.65"
            />
          ))}
          <text x="36" y="38" fill="#91A9C5" fontSize="9" fontFamily="IBM Plex Mono, monospace">
            ELEVATION A · ACOUSTIC BAFFLE STUDY
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] bg-[#101318] overflow-hidden relative border-b border-[#222833]">
      {project.imageSrc && (
        <img
          src={project.imageSrc}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          referrerPolicy="no-referrer"
        />
      )}
      {project.visualKind === 'ai-topography' && (
        <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-[#101318]/90 border border-[#C5AE89]/25 px-2.5 py-1.5 rounded-sm">
          <p className="font-label text-[9px] text-[#C5AE89]">
            Concept: Field Audio → Topographical Elevation Plate
          </p>
        </div>
      )}
    </div>
  );
}

export function PortfolioPage({ onSelectProject }: PortfolioPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All Projects');

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      {/* Portfolio Header & Category Filters */}
      <section className="relative pt-12 pb-8 lg:pt-16 lg:pb-10 border-b border-[#C5AE89]/20 overflow-hidden">
        <GoldNetworkLines className="absolute -top-6 right-0 w-[420px] h-[250px] opacity-75" />
        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <GoldDiamondKicker label="Portfolio · Selected Works" compact />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F1EBDD] tracking-tight">
              Curated Works &amp;{' '}
              <em className="italic text-[#C5AE89] font-normal">Explorations</em>
            </h1>
            <p className="text-xs sm:text-sm text-[#91A9C5] max-w-md leading-relaxed">
              Real creations across websites, games, and 3D modeling — built by Aaron, Orin, and
              Johnny Five together. Tap any project to explore it.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Portfolio categories"
            className="mt-8 flex items-center gap-2 overflow-x-auto lg:flex-wrap no-scrollbar pb-1"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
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

      {/* Project Gallery */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 min-w-0">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="bg-[#171C24] border border-[#222833] rounded-sm overflow-hidden flex flex-col justify-between group min-w-0"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`View project: ${project.title}`}
                    className="block w-full cursor-pointer text-left"
                  >
                    <ProjectVisualPreview project={project} />
                  </button>
                  <div className="p-5 sm:p-6">
                    <p className="font-label text-[10px] text-[#91A9C5] uppercase tracking-wider">
                      {project.category} · {project.status}
                      {project.isPlaceholder ? ' · Placeholder' : ''}
                    </p>
                    <h2 className="font-editorial text-xl text-[#F1EBDD] font-medium mt-1.5">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left hover:text-[#C5AE89] transition-colors"
                      >
                        {project.title}
                      </button>
                    </h2>
                    <p className="text-xs sm:text-sm text-[#91A9C5] mt-2 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                </div>
                <div className="px-5 sm:px-6 pb-5 pt-3 flex items-center justify-between border-t border-[#222833]/70">
                  <span className="font-label text-[10px] text-[#91A9C5]/80">
                    {project.isPlaceholder ? 'Placeholder Concept' : project.metaDetail.split('·')[0].trim()}
                  </span>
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
      </section>
    </>
  );
}
