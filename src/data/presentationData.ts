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
  patientZero: `${import.meta.env.BASE_URL}assets/aistudio/patient-zero.jpg`,
  ironTideBarracks: `${import.meta.env.BASE_URL}assets/aistudio/iron-tide-barracks.jpg`,
  ironTideFactory: `${import.meta.env.BASE_URL}assets/aistudio/iron-tide-factory.jpg`,
  miningVehicles: `${import.meta.env.BASE_URL}assets/aistudio/mining-vehicles.jpg`,
  badgerConstruction: `${import.meta.env.BASE_URL}assets/aistudio/badger-construction.jpg`,
  harringtonCole: `${import.meta.env.BASE_URL}assets/aistudio/harrington-cole.jpg`,
  ironTidePowerPlant: `${import.meta.env.BASE_URL}assets/aistudio/iron-tide-power-plant.jpg`,
  ironTideRefinery: `${import.meta.env.BASE_URL}assets/aistudio/iron-tide-refinery.jpg`,
  ironTideGuard: `${import.meta.env.BASE_URL}assets/aistudio/iron-tide-guard.jpg`,
  ironTideMiner: `${import.meta.env.BASE_URL}assets/aistudio/iron-tide-miner.jpg`,
  ironTideRocketGuard: `${import.meta.env.BASE_URL}assets/aistudio/iron-tide-rocket-guard.jpg`,
  patientZeroBack: `${import.meta.env.BASE_URL}assets/aistudio/patient-zero-back.jpg`,
  patientZeroSide: `${import.meta.env.BASE_URL}assets/aistudio/patient-zero-side.jpg`,
  patientZeroCivilian: `${import.meta.env.BASE_URL}assets/aistudio/patient-zero-civilian.jpg`,
  patientZeroMilitary: `${import.meta.env.BASE_URL}assets/aistudio/patient-zero-military.jpg`,
  patientZeroZone1: `${import.meta.env.BASE_URL}assets/aistudio/patient-zero-zone1.jpg`,
  patientZeroZone2: `${import.meta.env.BASE_URL}assets/aistudio/patient-zero-zone2.jpg`,
  kinetiqHero: `${import.meta.env.BASE_URL}assets/aistudio/kinetiq-hero-banner.jpg`,
  kinetiqFlavors: `${import.meta.env.BASE_URL}assets/aistudio/kinetiq-three-flavors.jpg`,
  kinetiqPoster: `${import.meta.env.BASE_URL}assets/aistudio/kinetiq-power-through.jpg`,
  evercrestHero: 'https://samaelsworkshop86.github.io/Evercrest-Outdoor-Living/assets/aistudio/hero-terraced-patio-firepit_583df137.jpg',
  evercrestPool: 'https://samaelsworkshop86.github.io/Evercrest-Outdoor-Living/assets/aistudio/pool-patio-outdoor-living_49c31964.jpg',
  evercrestPergola: 'https://samaelsworkshop86.github.io/Evercrest-Outdoor-Living/assets/aistudio/pergola-fireplace_1d37abbe.jpg',
  evercrestStonePath: 'https://samaelsworkshop86.github.io/Evercrest-Outdoor-Living/assets/aistudio/stone-path-luxury-home_514c7aaf.jpg',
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
  status: Exclude<ProjectStatus, 'Completed'>; // Real projects, honestly labeled
  isPlaceholder: boolean;
  summary: string;
  visualKind: ProjectVisualKind;
  imageSrc?: string;
  featuredOnHome?: boolean;
  liveUrl?: string;
  gallery?: { src: string; caption: string }[];
  metaDetail: string;
  disciplineNote: string;
  deliverables: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'patient-zero-biohazard',
    title: 'Patient Zero: Biohazard',
    category: 'Games',
    status: 'In Development',
    isPlaceholder: false,
    featuredOnHome: true,
    summary:
      'Open-world zombie infection game. You are the infector — spread the virus through a living city of 150 people, build your horde, and mutate standard zombies into Infectors, Runners, Mutators, and Brutes as the threat escalates from police to SWAT to military.',
    visualKind: 'game-image',
    imageSrc: BRAND_ASSETS.patientZeroZone1,
    metaDetail: 'Browser Game · Zone 1 Live, Zone 2 In Development',
    liveUrl: 'https://patient-zero-biohazard.ai.studio/',
    disciplineNote:
      'Built in Google AI Studio with a locked design spec: biomass economy, threat ladder, living-city traffic and pedestrians, and phone-first controls.',
    deliverables: ['Zone 1: City (v1.0 Live)', 'Zone 2: Residential (In Progress)', 'Modular Engine Rebuild'],
    gallery: [
      { src: BRAND_ASSETS.patientZeroZone1, caption: 'Zone 1 — The City' },
      { src: BRAND_ASSETS.patientZeroZone2, caption: 'Zone 2 — Residential' },
      { src: BRAND_ASSETS.patientZeroBack, caption: 'The Infector — Back' },
      { src: BRAND_ASSETS.patientZeroSide, caption: 'The Infector — Side' },
      { src: BRAND_ASSETS.patientZeroCivilian, caption: 'Civilian' },
      { src: BRAND_ASSETS.patientZeroMilitary, caption: 'Military' },
    ],
  },
  {
    id: 'iron-tide-model-collection',
    title: 'Iron Tide Model Collection',
    category: '3D Models',
    status: 'In Development',
    isPlaceholder: false,
    featuredOnHome: true,
    summary:
      'The model collection behind Iron Tide: Autonomous Command, our 3D real-time strategy game in the Command & Conquer tradition. Seven approved base and unit models — Power Plant, Refinery, Guard, Miner, Rocket Guard, Vehicle Factory, and Barracks — orange armor over gunmetal with deep electric-blue accents, built model by model in Babylon.js.',
    visualKind: 'model-3d',
    imageSrc: BRAND_ASSETS.ironTideBarracks,
    metaDetail: '3D RTS Models · Babylon.js · Seven Approved Models',
    disciplineNote:
      'Every model is built to one Babylon.js standard so the whole base works together in the final game, and each ships with its own interactive viewer — orbit, zoom, and animation controls. Production-gated animation: arms weld and vents smoke only while a vehicle is being built. Approved builds are archived in GitHub byte-for-byte.',
    deliverables: ['Seven Approved 3D Models', 'Interactive Model Viewers', 'Production Animation System', 'GitHub Model Library'],
    gallery: [
      { src: BRAND_ASSETS.ironTidePowerPlant, caption: 'Power Plant' },
      { src: BRAND_ASSETS.ironTideRefinery, caption: 'Refinery' },
      { src: BRAND_ASSETS.ironTideGuard, caption: 'Guard' },
      { src: BRAND_ASSETS.ironTideMiner, caption: 'Miner — Vehicle 07' },
      { src: BRAND_ASSETS.ironTideRocketGuard, caption: 'Rocket Guard' },
      { src: BRAND_ASSETS.ironTideFactory, caption: 'Vehicle Factory' },
    ],
  },
  {
    id: 'mining-vehicles-viewer',
    title: 'Mining Vehicles 3D Viewer',
    category: '3D Models',
    status: 'Experimental',
    isPlaceholder: false,
    summary:
      'Interactive 3D viewer for two orange 6-wheel mining rigs, built from reference artwork with rotating wheels and a spinning conical drill.',
    visualKind: 'model-3d',
    imageSrc: BRAND_ASSETS.miningVehicles,
    metaDetail: 'Interactive 3D Viewer · Vehicle 07',
    disciplineNote:
      'An experiment in turning flat reference visuals into explorable 3D machinery without redesigning the approved model.',
    deliverables: ['Orbit & Zoom Viewer', 'Animated Drill and Wheels', 'Mobile-First Framing'],
  },
  {
    id: 'kinetiq-performance-nutrition',
    title: 'KINETIQ Performance Nutrition',
    category: 'Websites',
    status: 'Concept',
    isPlaceholder: false,
    featuredOnHome: true,
    summary:
      'Premium performance nutrition brand concept: a three-page website — Home, Formula, and Company — in near-black and electric blue, built around cinematic shaker photography and honest pending formulation data.',
    visualKind: 'website-ui',
    imageSrc: BRAND_ASSETS.kinetiqHero,
    metaDetail: 'Brand Concept Website · React + TypeScript · Live on GitHub Pages',
    liveUrl: 'https://samaelsworkshop86.github.io/KINETIQ/',
    disciplineNote:
      'Aaron directing, Orin on architecture and QA, Johnny 5 building in Google AI Studio. Twenty brand images separated from cluster artwork and placed across all three pages; nutrition values stay clearly pending until formulation sign-off.',
    deliverables: ['Three-Page Website', 'Brand Image Library', 'Honest Pending-State Design'],
    gallery: [
      { src: BRAND_ASSETS.kinetiqHero, caption: 'KINETIQ Hero Banner' },
      { src: BRAND_ASSETS.kinetiqFlavors, caption: 'Three Flavors' },
      { src: BRAND_ASSETS.kinetiqPoster, caption: 'Power Through' },
    ],
  },
  {
    id: 'evercrest-outdoor-living',
    title: 'Evercrest Outdoor Living',
    category: 'Websites',
    status: 'Concept',
    isPlaceholder: false,
    summary:
      'Premium landscaping website concept for a fictional outdoor living company: four pages — Home, Services, Our Work, and About & Contact — in deep forest green, warm ivory, and muted gold, built around terraced stone patios, fire pits, and editorial garden photography.',
    visualKind: 'website-ui',
    imageSrc: BRAND_ASSETS.evercrestHero,
    metaDetail: 'Landscaping Website Concept · React + TypeScript · Live on GitHub Pages',
    liveUrl: 'https://samaelsworkshop86.github.io/Evercrest-Outdoor-Living/',
    disciplineNote:
      'Aaron directing, Johnny 5 building in Google AI Studio from an approved homepage mockup and his supplied photography. Interactive before-and-after sliders, a filterable 15-project gallery with lightbox, and an honest demonstration estimate form — Evercrest is a fictional showcase, so contact details and portfolio entries are labeled placeholders, never invented customers or jobs.',
    deliverables: ['Four-Page Website', 'Before-and-After Sliders', 'Filterable Gallery with Lightbox', 'Demonstration Estimate Form'],
    gallery: [
      { src: BRAND_ASSETS.evercrestHero, caption: 'Terraced Stone Patio and Fire Pit' },
      { src: BRAND_ASSETS.evercrestPool, caption: 'Pool Patio Outdoor Living' },
      { src: BRAND_ASSETS.evercrestPergola, caption: 'Pergola Fireplace Lounge' },
      { src: BRAND_ASSETS.evercrestStonePath, caption: 'Stone Path to Luxury Home' },
    ],
  },
  {
    id: 'badger-construction',
    title: 'Badger Construction',
    category: 'Websites',
    status: 'Concept',
    isPlaceholder: false,
    summary:
      'Professional construction business website concept: editorial, photo-led pages with clear legible typography, service pages, and quote-ready contact flow.',
    visualKind: 'website-ui',
    imageSrc: BRAND_ASSETS.badgerConstruction,
    metaDetail: 'Business Website Concept · Editorial & Photo-Led',
    disciplineNote:
      'Built to the studio professional website framework: three-second clarity, strong contrast, no small text, finished-product standard.',
    deliverables: ['Homepage Design', 'Service Page Structure', 'Lead-Gen Contact Flow'],
  },
  {
    id: 'harrington-cole-architecture',
    title: 'Harrington & Cole Architecture',
    category: 'Websites',
    status: 'Concept',
    isPlaceholder: false,
    summary:
      'Architecture studio website concept with an editorial, gallery-led layout — large photography, restrained typography, and a portfolio-first structure.',
    visualKind: 'website-ui',
    imageSrc: BRAND_ASSETS.harringtonCole,
    metaDetail: 'Architecture Website Concept · Gallery-Led',
    disciplineNote:
      'A study in letting the work carry the page: quiet chrome, generous whitespace, and type that stays readable at any age.',
    deliverables: ['Homepage Design', 'Portfolio Gallery Structure', 'Editorial Typography System'],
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
  isPlaceholder: boolean;
  date: string;
  readTime: string;
  deck: string;
  relatedProjectTitle: string;
  imageSrc?: string;
  liveUrl?: string;
  visualVariant: 'photo' | 'geometric' | 'typography' | 'topography';
  excerptParagraphs: string[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'evercrest-outdoor-living-build',
    title: 'Evercrest Outdoor Living: A Landscaping Website from Mockup to Live Link',
    category: 'Behind the Scenes',
    isPlaceholder: false,
    date: 'December 2026',
    readTime: '4 min read',
    deck: 'An approved homepage mockup, twenty-one supplied photographs, and two collages broken into tiles: building a four-page premium landscaping site in Google AI Studio, verifying every page live, then publishing it on GitHub Pages.',
    relatedProjectTitle: 'Evercrest Outdoor Living',
    imageSrc: BRAND_ASSETS.evercrestHero,
    liveUrl: 'https://samaelsworkshop86.github.io/Evercrest-Outdoor-Living/',
    visualVariant: 'photo',
    excerptParagraphs: [
      'Evercrest started the way our websites now start: an example homepage image first — terraced stone patio, fire pit, deep forest green and muted gold — approved before a line of code existed. Aaron supplied the gold-leaf logo and batches of landscaping photography, including two 4x4 collages that were separated into individual tiles so no collage ever shipped on the site.',
      'The build went into Google AI Studio with the mockup attached as the design to follow. Every page was then checked live at phone width: navigation, six services, draggable before-and-after sliders, gallery filters, lightbox, and the estimate form. Two defects were caught and fixed — a duplicated service number and a lightbox close button that vanished on small screens. Evercrest is a fictional demonstration company, so the site says so plainly: placeholder contact details, demonstration portfolio entries, and a form that never claims a request was delivered.',
    ],
  },
  {
    id: 'kinetiq-brand-build',
    title: 'KINETIQ: Building a Performance Nutrition Brand in a Day',
    category: 'Behind the Scenes',
    isFeatured: true,
    isPlaceholder: false,
    date: 'December 2026',
    readTime: '4 min read',
    deck: 'From cluster artwork to a live three-page website: separating twenty brand images, catching a competitor logo before it shipped, and keeping every nutrition number honest.',
    relatedProjectTitle: 'KINETIQ Performance Nutrition',
    imageSrc: BRAND_ASSETS.kinetiqHero,
    liveUrl: 'https://samaelsworkshop86.github.io/KINETIQ/',
    visualVariant: 'photo',
    excerptParagraphs: [
      'KINETIQ started as a master build prompt and four reference images. One of them carried another company\'s branding on every tub — caught in review and excluded before it ever reached the site. The remaining shots set the identity: near-black, graphite, and electric blue around a black shaker in blue smoke.',
      'Orin\'s cluster artwork arrived as two contact sheets. We separated all twenty panels into individual photos, sent both sets into the Studio build, then phone-checked every page: a cropped poster fixed, a broken nutrition table rebuilt clean, faces uncropped, small text raised. The formula itself is still pending, so the site says so — XX placeholders instead of invented numbers.',
    ],
  },
  {
    id: 'geometric-drafting-to-light',
    title: 'Building Systems That Think: From Drafting Table to Faceted Light',
    category: 'Process',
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
