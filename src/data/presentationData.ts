export const BRAND_ASSETS = {
  logoSymbol: `${import.meta.env.BASE_URL}assets/aistudio/synergy-logo-symbol_3fa929fe.png`,
  logoWordmark: `${import.meta.env.BASE_URL}assets/aistudio/synergy-logo-wordmark_9467111a.png`,
  heroArtwork: `${import.meta.env.BASE_URL}assets/aistudio/hero-artwork_d64c88b4.jpg`,
  echoForest: `${import.meta.env.BASE_URL}assets/aistudio/echo-forest_5407afc5.jpg`,
  aerialDrifter: `${import.meta.env.BASE_URL}assets/aistudio/aerial-drifter_6394b20e.jpg`,
  luminaStudy: `${import.meta.env.BASE_URL}assets/aistudio/lumina-study_0254f467.jpg`,
  journalProcess: `${import.meta.env.BASE_URL}assets/aistudio/journal-process_22706613.jpg`,
  aiVisual: `${import.meta.env.BASE_URL}assets/aistudio/portfolio_ai_visual_1796532639204.jpg`,
  musicCover: `${import.meta.env.BASE_URL}assets/aistudio/portfolio_music_cover_1796532639621.jpg`,
} as const;

export type MockupRouteId = 'home' | 'portfolio' | 'journal' | 'about';

export interface MockupNavDestination {
  id: MockupRouteId;
  label: string;
  route: string;
}

export const MOCKUP_NAV_DESTINATIONS: MockupNavDestination[] = [
  { id: 'home', label: 'Home', route: '/' },
  { id: 'portfolio', label: 'Portfolio', route: '/portfolio' },
  { id: 'journal', label: 'Creative Journal', route: '/journal' },
  { id: 'about', label: 'About', route: '/about' },
];

export const PLACEHOLDER_SOCIALS = [
  { channel: 'Instagram', status: 'Social link placeholder' },
  { channel: 'LinkedIn', status: 'Social link placeholder' },
  { channel: 'ArtStation', status: 'Portfolio link placeholder' },
  { channel: 'Email', status: 'Studio email placeholder' },
] as const;

export interface ColorSwatch {
  name: string;
  hex: string;
  role: string;
  usage: string;
  textOnSwatch: string;
  borderClass?: string;
}

export const PALETTE_SWATCHES: ColorSwatch[] = [
  {
    name: 'Near-Black Obsidian',
    hex: '#101318',
    role: 'Primary Canvas',
    usage: '60% foundational background across hero, galleries, and reading frames.',
    textOnSwatch: '#F1EBDD',
  },
  {
    name: 'Deep Charcoal',
    hex: '#171C24',
    role: 'Elevated Surface',
    usage: '30% structural containers, editorial cards, and mockup stage framing.',
    textOnSwatch: '#F1EBDD',
  },
  {
    name: 'Secondary Charcoal',
    hex: '#222833',
    role: 'Interactive Surface & Borders',
    usage: 'Hover surfaces, active filter wells, and 1px hairline structural dividers.',
    textOnSwatch: '#F1EBDD',
  },
  {
    name: 'Warm Ivory',
    hex: '#F1EBDD',
    role: 'Primary Editorial Ink',
    usage: 'Headlines, long-form prose, and light specimen paper backgrounds.',
    textOnSwatch: '#101318',
  },
  {
    name: 'Muted Steel Blue',
    hex: '#91A9C5',
    role: 'Secondary Atmospheric Accent',
    usage: 'Supporting body metadata, technical labels, and cool atmospheric gradients.',
    textOnSwatch: '#101318',
  },
  {
    name: 'Champagne Gold',
    hex: '#C5AE89',
    role: 'Brand & Focal Accent',
    usage: '10% high-intent focal budget: Twin-Form Diamond mark, active indicators, hairline highlights.',
    textOnSwatch: '#101318',
  },
];

export type PortfolioCategory =
  | 'All Projects'
  | 'Websites'
  | 'Games'
  | '3D Models'
  | 'AI Projects'
  | 'Digital Artwork'
  | 'Music & Audio'
  | 'Applications & Tools'
  | 'Other Creations';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All Projects',
  'Websites',
  'Games',
  '3D Models',
  'AI Projects',
  'Digital Artwork',
  'Music & Audio',
  'Applications & Tools',
  'Other Creations',
];

export type ProjectStatus =
  | 'Concept'
  | 'Experimental'
  | 'In Development'
  | 'Ready for Review'
  | 'Completed'
  | 'Archived';

export type ProjectVisualKind =
  | 'game-image'
  | 'model-3d'
  | 'website-ui'
  | 'music-audio'
  | 'ai-topography'
  | 'digital-vector'
  | 'app-tool-ui'
  | 'kinetic-object';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All Projects'>;
  status: Exclude<ProjectStatus, 'Completed'>; // Fictional placeholders are never marked Completed
  isPlaceholder: true;
  summary: string;
  visualKind: ProjectVisualKind;
  imageSrc?: string;
  featuredOnHome?: boolean;
  metaDetail: string;
  disciplineNote: string;
  deliverables: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'echo-forest',
    title: 'Echo Forest',
    category: 'Games',
    status: 'In Development',
    isPlaceholder: true,
    featuredOnHome: true,
    summary:
      'A narrative exploration game set in a shifting faceted forest ecosystem. Atmospheric, story-driven gameplay guided by light and resonance.',
    visualKind: 'game-image',
    imageSrc: BRAND_ASSETS.echoForest,
    metaDetail: 'Vertical Slice Concept · Atmospheric Exploration',
    disciplineNote:
      'Placeholder concept exploring environmental storytelling and low-poly faceted world art.',
    deliverables: ['Worldbuilding Bible', 'Lighting & Mist Study', 'Diegetic Interface Prototype'],
  },
  {
    id: 'aerial-drifter',
    title: 'Aerial Drifter',
    category: '3D Models',
    status: 'Concept',
    isPlaceholder: true,
    featuredOnHome: true,
    summary:
      'Hard-surface faceted dirigible craft inlaid with champagne-gold wireframe seams hovering above monolithic mist-shrouded architecture.',
    visualKind: 'model-3d',
    imageSrc: BRAND_ASSETS.aerialDrifter,
    metaDetail: 'Hard-Surface 3D Study · Wireframe & Studio Lighting',
    disciplineNote:
      'Placeholder 3D asset demonstrating contrast between matte charcoal hull panels and luminous gold accents.',
    deliverables: ['Sub-D CAD Mesh', 'PBR Material Shaders', 'Interactive Turntable Rig'],
  },
  {
    id: 'lumina-study',
    title: 'Lumina Study',
    category: 'Digital Artwork',
    status: 'Experimental',
    isPlaceholder: true,
    featuredOnHome: true,
    summary:
      'Refractive geometric polyhedra suspended along fine golden network lines, examining internal light dispersion across dark basalt planes.',
    visualKind: 'game-image',
    imageSrc: BRAND_ASSETS.luminaStudy,
    metaDetail: 'Generative Light Study · Digital Exhibition Plate',
    disciplineNote:
      'Placeholder digital artwork study derived from the Synergy Creations faceted diamond visual language.',
    deliverables: ['Lighting & Refraction Study', 'High-Resolution Print Plates', 'Motion Loop Concept'],
  },
  {
    id: 'basalt-cartography',
    title: 'Basalt Cartography Engine',
    category: 'AI Projects',
    status: 'Experimental',
    isPlaceholder: true,
    summary:
      'Prompt-guided elevation synthesis translating acoustic field recordings into sculpted topographical contour plates.',
    visualKind: 'ai-topography',
    imageSrc: BRAND_ASSETS.aiVisual,
    metaDetail: 'Concept + Visual Output · Diffusion & Elevation Mesh',
    disciplineNote:
      'Placeholder AI research piece pairing generative terrain synthesis with deterministic contour plotting.',
    deliverables: ['Input Conditioning Pipeline', 'High-Res Contour Prints', 'Prompt Rubric Notes'],
  },
  {
    id: 'atelier-monograph-web',
    title: 'Kestrel Architectural Archive',
    category: 'Websites',
    status: 'In Development',
    isPlaceholder: true,
    summary:
      'Editorial web monograph designed around asymmetric grid chapters, archival plates, and instant keyboard navigation.',
    visualKind: 'website-ui',
    metaDetail: 'Browser Concept · Editorial Typography & Grid System',
    disciplineNote:
      'Placeholder website design showcasing clean reading cadence and restrained monochrome-gold framing.',
    deliverables: ['Information Architecture', 'Desktop & Mobile Mockups', 'Static React Build'],
  },
  {
    id: 'stillness-in-slate',
    title: 'Stillness in Slate (LP Concept)',
    category: 'Music & Audio',
    status: 'Concept',
    isPlaceholder: true,
    summary:
      'Eight-track electro-acoustic suite combining modular tape loops, bowed stone resonance, and tactile vinyl packaging.',
    visualKind: 'music-audio',
    imageSrc: BRAND_ASSETS.musicCover,
    metaDetail: '44:18 Total Runtime · 24-bit / 96kHz Master Concept',
    disciplineNote:
      'Placeholder audio project uniting visual cover geometry with calm spatial sound design.',
    deliverables: ['Cover Art Direction', 'Tracklist & Liner Notes', 'Binaural Mix Study'],
  },
  {
    id: 'frame-cadence-utility',
    title: 'Cadence Grid Inspector',
    category: 'Applications & Tools',
    status: 'In Development',
    isPlaceholder: true,
    summary:
      'Lightweight browser workspace for auditing typographic rhythm, optical contrast ratios, and baseline alignment.',
    visualKind: 'app-tool-ui',
    metaDetail: 'Desktop Web Utility · TypeScript + Canvas Overlay',
    disciplineNote:
      'Placeholder internal studio tool designed to keep editorial layouts consistent across breakpoints.',
    deliverables: ['Contrast Auditor', 'Baseline Grid Overlay', 'Token Export Spec'],
  },
  {
    id: 'brass-acoustic-baffle',
    title: 'Modular Desk Diffuser',
    category: 'Other Creations',
    status: 'Concept',
    isPlaceholder: true,
    summary:
      'Small-batch physical studio object exploring folded matte acoustic felt and CNC-milled champagne aluminum.',
    visualKind: 'kinetic-object',
    metaDetail: 'Industrial Design Study · Physical Fabrication Concept',
    disciplineNote:
      'Placeholder cross-disciplinary creation bridging tactile studio acoustics with geometric sculpture.',
    deliverables: ['Acoustic Simulation', 'Folded Geometry Pattern', 'Material Sample Spec'],
  },
];

export type JournalCategory =
  | 'All'
  | 'Process'
  | 'Research'
  | 'Behind the Scenes'
  | 'Tutorials'
  | 'Experiments';

export const JOURNAL_CATEGORIES: JournalCategory[] = [
  'All',
  'Process',
  'Research',
  'Behind the Scenes',
  'Tutorials',
  'Experiments',
];

export interface JournalArticle {
  id: string;
  title: string;
  category: Exclude<JournalCategory, 'All'>;
  isFeatured?: boolean;
  isPlaceholder: true;
  date: string;
  readTime: string;
  deck: string;
  relatedProjectTitle: string;
  imageSrc?: string;
  visualVariant: 'photo' | 'geometric' | 'typography' | 'topography';
  excerptParagraphs: string[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'geometric-drafting-to-light',
    title: 'Building Systems That Think: From Drafting Table to Faceted Light',
    category: 'Process',
    isFeatured: true,
    isPlaceholder: true,
    date: 'November 2026',
    readTime: '6 min read',
    deck: 'How hand-drawn gold wireframe studies and faceted crystal prototypes guide the proportions, shadow depth, and restraint of our digital creations.',
    relatedProjectTitle: 'Lumina Study',
    imageSrc: BRAND_ASSETS.journalProcess,
    visualVariant: 'photo',
    excerptParagraphs: [
      'Before writing a single shader or placing a frame in layout software, geometric forms reveal their logic fastest on heavy black drafting paper ruled in fine champagne-gold linework.',
      'Studying how physical light passes through a faceted diamond crystal shows where edges catch warmth and where obsidian planes should recede into quiet shadow.',
    ],
  },
  {
    id: 'restraint-in-generative-topography',
    title: 'Designing Deterministic Guardrails for Generative Terrain',
    category: 'Research',
    isPlaceholder: true,
    date: 'October 2026',
    readTime: '5 min read',
    deck: 'Pairing AI-assisted visual synthesis with strict vector contour rules so outputs remain cohesive, legible, and artist-directed.',
    relatedProjectTitle: 'Basalt Cartography Engine',
    imageSrc: BRAND_ASSETS.aiVisual,
    visualVariant: 'topography',
    excerptParagraphs: [
      'Raw generative output often drifts toward visual noise. By constraining elevation fields to fixed contour intervals and a four-stop tonal ramp, creative direction stays anchored in studio intent.',
    ],
  },
  {
    id: 'editorial-type-dark-surfaces',
    title: 'Optical Weight Compensation for Serifs on Near-Black Screens',
    category: 'Tutorials',
    isPlaceholder: true,
    date: 'October 2026',
    readTime: '4 min read',
    deck: 'Practical guidelines for tuning Fraunces display headings, Manrope body line-height, and warm ivory contrast on #101318 canvases.',
    relatedProjectTitle: 'Kestrel Architectural Archive',
    visualVariant: 'typography',
    excerptParagraphs: [
      'Pure white text on pure black introduces halation that tires the eye. Shifting to warm ivory (#F1EBDD) over near-black (#101318) softens glare while preserving crisp editorial contrast.',
    ],
  },
  {
    id: 'echo-forest-atmosphere',
    title: 'Shaping Faceted Ecosystems and Light Shafts in Echo Forest',
    category: 'Behind the Scenes',
    isPlaceholder: true,
    date: 'September 2026',
    readTime: '7 min read',
    deck: 'Balancing low-poly geometric foliage against volumetric slate-blue mist and warm directional rays without cluttering the viewport.',
    relatedProjectTitle: 'Echo Forest',
    imageSrc: BRAND_ASSETS.echoForest,
    visualVariant: 'photo',
    excerptParagraphs: [
      'When environmental light and architectural rhythm lead the player naturally, screen overlays can step back into a whisper.',
    ],
  },
  {
    id: 'aerial-drifter-seams',
    title: 'Wireframe Surface Discipline on Hard-Surface Hull Geometry',
    category: 'Experiments',
    isPlaceholder: true,
    date: 'September 2026',
    readTime: '3 min read',
    deck: 'Testing how subtle champagne-gold panel seams define silhouette readability across mist-shrouded aerial scenes.',
    relatedProjectTitle: 'Aerial Drifter',
    imageSrc: BRAND_ASSETS.aerialDrifter,
    visualVariant: 'geometric',
    excerptParagraphs: [
      'A restrained accent line traced along structural hull seams gives dark faceted forms crisp definition against overcast horizons.',
    ],
  },
];

export const ABOUT_SECTIONS = [
  {
    number: '01',
    heading: 'What is Synergy Creations',
    body: 'Synergy Creations is an independent creative technology studio exploring the intersection of visual craft, interactive engineering, spatial design, and imaginative digital systems. Built as a multidisciplinary practice, the studio treats websites, games, 3D objects, audio works, and experimental tools as connected expressions of a single design philosophy.',
  },
  {
    number: '02',
    heading: 'Our Philosophy',
    body: 'Ideas have no boundaries, yet great execution demands clarity and restraint. We favor deliberate pacing over noise, architectural structure over ornamental clutter, and human authorship over automated novelty. Every tool—whether traditional or AI-assisted—exists to serve clear creative intent.',
  },
  {
    number: '03',
    heading: 'Our Vision',
    body: 'To cultivate a living body of original creative works and interactive experiences that feel calm, enduring, and tactile in an era of disposable digital templates—proving that small, focused studios can build work of lasting craft across multiple disciplines.',
  },
  {
    number: '04',
    heading: 'What We Create',
    body: 'Our output spans editorial websites and web applications, atmospheric game concepts, real-time 3D models, AI-assisted visual studies, digital artwork, ambient music and sound design, and focused studio utilities.',
  },
  {
    number: '05',
    heading: 'Our Creative Process',
    body: 'Every project moves through four grounded stages: exploratory framing (defining the central question and aesthetic rules), structural prototyping (testing layout, interaction, or spatial geometry), critical refinement (auditing legibility, rhythm, and technical precision), and curated publication.',
  },
  {
    number: '06',
    heading: 'Our Technology and Tools',
    body: 'We build primarily with modern web standards—React, TypeScript, Tailwind CSS, semantic HTML, WebGL/3D pipelines, and digital audio workstations—paired selectively with AI workflows for research, structural critique, and rapid prototyping.',
  },
  {
    number: '07',
    heading: 'Our Future Direction',
    body: 'As Synergy Creations grows from foundational identity into a full showcase, the roadmap expands toward dedicated interactive case studies, deeper journal essays, playable micro-experiments, and downloadable studio tools.',
  },
] as const;

export const COLLABORATION_ROSTER = [
  {
    name: 'AARON',
    role: 'Owner · Creative Director · Decision-Maker · Final Approval Authority',
    badge: 'Human Founder & Sole Owner',
    description:
      'Sets studio vision, creative direction, aesthetic standards, and project priorities. Holds sole ownership and final approval authority over every concept, brand decision, and published work.',
    isOwner: true,
  },
  {
    name: 'ORIN',
    role: 'AI Collaborator · Architecture, Strategy, Research, Independent Analysis & Quality Assurance',
    badge: 'AI Collaborator',
    description:
      'Supports Aaron with structural system architecture, strategic planning, technical research, independent critique, and quality assurance review—always operating under human direction.',
    isOwner: false,
  },
  {
    name: 'JOHNNY FIVE',
    role: 'AI Collaborator · Design & Development Assistance',
    badge: 'AI Collaborator',
    description:
      'Assists with visual mockups, UI prototyping, component implementation, and front-end iteration under Aaron’s creative direction and final approval.',
    isOwner: false,
  },
] as const;

export const ROUTE_ARCHITECTURE = [
  {
    route: '/',
    title: 'Home',
    purpose: 'Artwork-led studio gateway introducing core philosophy, featured placeholder works, capabilities, journal preview, and experiments.',
    connectsTo: ['/portfolio', '/journal', '/about'],
  },
  {
    route: '/portfolio',
    title: 'Portfolio',
    purpose: 'Filterable multi-disciplinary showcase across 8 creative categories with varied media presentations and project status transparency.',
    connectsTo: ['/portfolio/:slug (Future Detail Route)', '/about'],
  },
  {
    route: '/journal',
    title: 'Creative Journal',
    purpose: 'Editorial magazine layout featuring long-form process essays, research notes, tutorials, behind-the-scenes stories, and links to related projects.',
    connectsTo: ['/journal/:slug (Future Detail Route)', '/portfolio'],
  },
  {
    route: '/about',
    title: 'About',
    purpose: 'Studio manifesto covering philosophy, vision, capabilities, process, tooling, future direction, honest human-AI collaboration structure, and contact placeholders.',
    connectsTo: ['/portfolio', '/journal'],
  },
] as const;

export const FUTURE_ROUTES = [
  {
    route: '/portfolio/:slug',
    title: 'Individual Project Case Study',
    note: 'Dedicated full-bleed showcase with process notes, technical breakdown, interactive media embeds, and direct links to related journal entries.',
  },
  {
    route: '/journal/:slug',
    title: 'Individual Journal Article',
    note: 'Focused long-form reading canvas with 65–75ch editorial measure, figure captions, code/process notes, and linked portfolio references.',
  },
] as const;

export const TECH_RECOMMENDATIONS = [
  {
    title: 'Static-First React + TypeScript',
    summary: 'Compile into clean static HTML, CSS, and ES modules with strict TypeScript data models so content remains fast, predictable, and zero-maintenance.',
  },
  {
    title: 'Reusable Modular Components',
    summary: 'Share a single canonical Header, Footer, ProjectCard, ArticleCard, and MediaFrame across routes so visual updates propagate cleanly.',
  },
  {
    title: 'Intentional Responsive Architecture',
    summary: 'Author desktop (1280px–1440px) and mobile (375px+) layouts with dedicated spatial rhythm rather than shrinking multi-column grids blindly.',
  },
  {
    title: 'SEO-Friendly Routes & Semantic HTML',
    summary: 'Use clean URLs (/, /portfolio, /journal, /about), landmark elements (<header>, <nav>, <main>, <article>, <footer>), and per-route metadata.',
  },
  {
    title: 'Accessibility & Contrast Discipline',
    summary: 'Maintain WCAG AA contrast (warm ivory #F1EBDD on #101318 exceeds 14:1), visible focus-visible rings, keyboard modals, and prefers-reduced-motion support.',
  },
  {
    title: 'Optimized Media & Platform Portability',
    summary: 'Serve properly sized WebP/AVIF/SVG assets with explicit aspect ratios and host anywhere—Cloudflare Pages, Vercel, Netlify, or static object storage.',
  },
  {
    title: 'No Unnecessary Database or Backend',
    summary: 'Keep the studio site database-free using versioned TypeScript/MDX content files unless a concrete user account, search, or editorial CMS need emerges later.',
  },
] as const;
