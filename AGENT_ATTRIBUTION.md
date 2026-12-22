# Agent Attribution & Work Log

**Repository:** `samaelsworkshop86/Synergy-Creations-`  
**Owner / final approval:** Aaron  
**Architecture, review, documentation, and QA agent:** ORIN (ChatGPT)  
**Build / integration agent:** Johnny Five (J5 / Meta Muse), when explicitly identified in a task or commit.

## Mandatory attribution protocol

Every future contribution must identify its responsible person or agent in the commit message, pull-request title/body, and relevant GitHub issue/PR comments.

Use these labels consistently:

- `[AARON]` — owner decisions, requirements, approvals, and final acceptance.
- `[ORIN]` — architecture, analysis, code changes, review, QA, documentation, and coordination performed by ORIN.
- `[JOHNNY FIVE]` or `[J5]` — implementation/build/integration work performed by Johnny Five.
- For joint work, list each contributor and describe their separate responsibilities. Never attribute one agent's work to another.
- If the actor is unknown or work is imported, state `[UNATTRIBUTED / EXTERNAL]` until verified. Do not guess.
- Record the date, scope, changed files or areas, validation performed, deployment status, and any outstanding limitations.
- A successful build/deployment must not be described as proof of Google indexing, rankings, or live endpoint accessibility unless those were independently checked.

## SEO work attribution — 2026-12-22

### [ORIN] SEO foundation — PR #4

ORIN implemented and documented the SEO foundation in PR #4, **“SEO foundation: route metadata, structured data, and sitemap automation.”**

Scope recorded in that PR:
- Route-specific titles, descriptions, canonical URLs, Open Graph, and Twitter metadata.
- Organization and WebSite structured data, plus route-appropriate CreativeWork, Article, CollectionPage/ItemList, AboutPage, and BreadcrumbList JSON-LD.
- Build-time prerendering of actual React route content, followed by browser hydration.
- Crawlable, GitHub Pages base-path-aware navigation.
- XML sitemap generation from the route registry.
- CI checks for TypeScript, production build, sitemap/robots artifacts, structured data, and prerendered content.
- Google Search Console verification HTML file added to the public assets.

PR: https://github.com/samaelsworkshop86/Synergy-Creations-/pull/4

### [ORIN] Crawlability follow-up — PR #5

ORIN implemented the follow-up in PR #5, **“SEO: make project and journal detail pages crawlable.”**

Scope:
- Replaced JavaScript-only project and journal card actions with descriptive anchor links.
- Preserved client-side navigation while enabling crawler discovery, keyboard navigation, and open-in-new-tab behavior.
- Corrected the footer home link for the GitHub Pages project base path.

PR: https://github.com/samaelsworkshop86/Synergy-Creations-/pull/5

### Verification boundary

The repository records report successful TypeScript/build/SEO artifact checks and successful GitHub Pages deployments for the corresponding work. This does **not** independently establish that Google has fetched every sitemap URL, indexed every page, or improved rankings.

Outstanding external verification:
1. Confirm the live `sitemap.xml` returns valid XML at the deployed GitHub Pages URL.
2. Confirm Google Search Console reports the sitemap as successfully processed.
3. Inspect important URLs individually for crawl/index status.
4. Measure Core Web Vitals and real-user performance.
5. Continue improving original project/article content and relevant internal links.

## Required handoff format

Use this structure in future PRs and work-log entries:

```md
**Attribution:** [ORIN] / [JOHNNY FIVE] / [AARON]
**Date:**
**Scope completed:**
**Files / areas changed:**
**Validation:**
**Commit / PR:**
**Deployment status:**
**Known limitations / next owner:**
```

This file is the persistent attribution reference for human and agent handoffs. Update it when meaningful work is completed; do not silently overwrite or erase prior attribution.


## Portfolio-wide SEO rollout plan — 2026-12-22

**Attribution:** [ORIN] — planning, architecture guidance, and repository documentation.  
**Owner / sequencing approval:** [AARON].  
**Implementation agent:** [JOHNNY FIVE] / [J5] only when assigned and explicitly identified.  
**Status:** Planned; not yet implemented across the portfolio.

### Objective

Make every eligible public-facing Synergy Creations project discoverable through Google and other search engines. Each project must be evaluated individually; do not assume one shared sitemap, domain, or SEO configuration works for every repository or hosting arrangement.

### Required per-project SEO baseline

1. **Public landing page:** Provide a stable, publicly accessible URL with useful, original, visible HTML content describing the project. A playable game canvas alone is not sufficient.
2. **Rendering strategy:** Prefer semantic HTML and static generation/prerendering for public-facing content. JavaScript/TypeScript remains appropriate for interactive applications and game engines. Ensure essential text, headings, links, and metadata are present in the delivered HTML without depending entirely on client-side rendering.
3. **Metadata:** Unique, accurate title and meta description for the homepage and each meaningful public route; correct canonical URL; appropriate Open Graph/social metadata.
4. **Crawlable architecture:** Use descriptive URLs, real anchor elements with valid `href` values, logical heading structure, accessible navigation, and relevant internal links. Avoid orphan pages and JavaScript-only navigation.
5. **Structured data:** Add only schema types that accurately describe visible page content and comply with search-engine guidelines. Validate JSON-LD; do not add fabricated ratings, reviews, dates, or claims.
6. **Images and media:** Descriptive filenames where practical, useful alt text, optimized dimensions/formats, and relevant captions/context.
7. **Technical accessibility:** Check HTTP status, redirects, canonical consistency, mobile usability, page performance/Core Web Vitals, and ensure important resources are not blocked.
8. **Robots and sitemap:** Create a project-specific `robots.txt` and XML sitemap listing only canonical, indexable, successful URLs. Include accurate absolute URLs and last-modified dates only when reliable. Exclude duplicates, redirects, errors, private routes, and noindex pages. Confirm the sitemap is reachable and valid.
9. **Quality gates:** Add automated checks for sitemap generation/validity, robots directives, canonical URLs, metadata presence, broken internal links, and prerendered content where technically feasible.
10. **Search Console:** After the project is publicly deployed, verify the correct property (including URL-prefix/subdirectory where applicable), submit that project's sitemap, inspect priority URLs, request indexing when appropriate, and monitor indexing reports and enhancements.

### Per-project rollout sequence

- Inventory all public projects, repositories, production URLs, hosting providers, frameworks, and whether each project is intended to be public/indexable.
- Audit each project before changing it. Record its current SEO state, architecture, blockers, and recommended implementation.
- Implement and test one project at a time. Preserve its existing framework and gameplay functionality; do not rewrite a project from JavaScript/TypeScript to static HTML solely for SEO.
- Deploy only with [AARON]'s approval where required by the project's controls.
- Verify live page source/rendered content, sitemap URL and XML validity, robots behavior, canonical targets, and representative routes.
- Configure Google Search Console separately for each applicable site/property and submit its sitemap. Record verification and processing status without claiming indexing until Search Console confirms it.
- Maintain a per-project status table with owner, implementation commit/PR, deployment, validation evidence, Search Console status, and unresolved work.

### Separation from game development

The planned Patient Zero Zone 3 work is a separate game-development task. Do not let this portfolio SEO roadmap silently expand the Zone 3 scope or alter Patient Zero gameplay. After the game work and code review, audit Patient Zero's public landing page and discoverability as a separate, explicitly tracked task.

### Completion criteria

A project is not marked SEO-complete merely because its build passes or a sitemap file exists. Completion requires:
- Relevant public pages deliver useful crawlable content.
- Technical checks pass.
- Live canonical URLs and sitemap are independently verified.
- Search Console accepts/processes the sitemap where configured.
- Indexing status is reported accurately; Google ranking outcomes are monitored, never guaranteed.

### Attribution and handoff

All commits, PRs, issues, and substantive comments must use the repository's mandatory labels: [AARON], [ORIN], and [JOHNNY FIVE]/[J5]. Each handoff must state exactly who performed the work, what changed, what was tested, what was deployed, and what remains outstanding. Unknown authorship must be marked unattributed rather than guessed.


## [ORIN] Technology selection standard — 2026-12-22

**Status:** Standing project-planning rule, approved by [AARON].

Whenever [AARON] proposes a game, website, application, or software project, [ORIN] must recommend a suitable technology stack before implementation begins. Evaluate project requirements, target devices, performance budget, 3D complexity, SEO/discoverability, accessibility, maintainability, hosting/deployment constraints, and existing architecture. Do not default automatically to a familiar framework.

### Game and 3D project selection
- Evaluate **Babylon.js** when a full-featured 3D engine is advantageous: integrated scene systems, cameras, materials, animation, physics integrations, GUI, asset loading, tooling, and game-oriented workflows.
- Evaluate **Three.js** when a flexible, lower-level 3D rendering library is the better fit and the project benefits from assembling its own systems.
- Consider other justified options, such as Godot, Unity, PlayCanvas, or a 2D engine for a 2D-first game.
- Explain trade-offs and recommend one primary option. Do not change an established project's engine or architecture without [AARON]'s explicit approval.

### Website and application selection
Do not treat plain HTML and CSS as the only website technologies. Consider:
- **HTML** for semantic document structure/content; **CSS** for styling/layout.
- **JavaScript** for browser behavior; **TypeScript** for JavaScript with static typing and stronger tooling.
- **React** for component-based user interfaces; it is a UI library, not a complete website framework by itself.
- **Next.js** for React applications needing integrated routing, server rendering/static generation, and server-side capabilities.
- **Vue** or **Svelte** for component-based interfaces with different development models and ecosystem trade-offs.
- **Astro** for content-focused sites benefiting from static output and selectively hydrated interactive components.
- **Node.js** and suitable backend frameworks/services for server-side APIs and application logic. Select databases, authentication, CMS, and hosting based on actual requirements.

Distinguish programming languages (JavaScript/TypeScript), UI libraries (React), frameworks (such as Next.js), rendering/build strategies (static generation, server rendering, client rendering), and hosting/backend services. These categories are not interchangeable.

### Required recommendation format
Before coding, provide:
1. Recommended stack and the role of each major technology.
2. Why it fits the project's requirements.
3. Viable alternatives and trade-offs.
4. SEO/crawlability implications for websites and public game landing pages.
5. Performance, mobile/device, maintainability, and deployment considerations.
6. Risks, constraints, or migration implications.

For websites, preserve crawlable semantic HTML and ensure important public content is available to search engines; choosing React alone does not guarantee good SEO. For games, distinguish the public-facing website/landing-page stack from the in-game rendering engine.

### Approval boundary
A technology recommendation is planning guidance, not authorization to build. [ORIN] and other agents must not modify code, create assets, consume paid resources, or deploy until [AARON] explicitly authorizes that work. Continue using the repository's attribution protocol for every implementation and handoff.
