# Synergy Creations

The official website of **Synergy Creations**, an independent creative
technology studio. *Ideas have no boundaries.*

Built with React, TypeScript, Vite, and Tailwind CSS.

## Pages

- **Home** — hero, featured creations, capabilities, journal and experiments previews
- **Portfolio** — filterable gallery of creations (Websites, Games, 3D Models,
  AI Projects, Digital Artwork, Music & Audio, Applications & Tools, Other Creations)
- **Creative Journal** — editorial articles on process, research, and experiments
- **About** — the studio, its philosophy, process, and the collaboration behind it

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production build is written to `dist/`. Any static hosting platform
(Netlify, Vercel, Cloudflare Pages, GitHub Pages) can build and serve it with:

- **Build command:** `npm run build`
- **Output directory:** `dist`

GitHub Pages is wired up in `.github/workflows/deploy.yml`: every push to
`main` builds and deploys automatically (the build sets `GITHUB_PAGES=true`
so asset paths resolve under `/Synergy-Creations-/`).

## Assets

All site images live in one folder: `public/assets/aistudio/` (logo, hero
artwork, project images, and generated visuals), referenced by the code at
`/assets/aistudio/...`.

## Ownership

Owned and directed by Aaron Lemay. Orin and Johnny Five contribute as AI
collaborators; final creative authority rests with the owner.

<!-- deployed via GitHub Pages -->
