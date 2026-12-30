# Google Search Console Sitemap Fetch Investigation

**Project:** Synergy Creations  
**Repository:** `samaelsworkshop86/Synergy-Creations-`  
**Live site:** https://samaelsworkshop86.github.io/Synergy-Creations-/  
**Canonical sitemap URL to submit:** https://samaelsworkshop86.github.io/Synergy-Creations-/sitemap.xml  
**Robots file URL:** https://samaelsworkshop86.github.io/Synergy-Creations-/robots.txt  
**Investigation note created:** 2026-12-30  
**Status:** Open — diagnose live fetch before changing SEO implementation.

## 1. Reported symptom

Aaron reports the following Search Console behavior:

1. The sitemap URL is entered into Google Search Console.
2. Search Console initially displays a green confirmation/accepted indication, suggesting the sitemap submission request was accepted.
3. After the report reloads or is revisited, the sitemap status changes to **“Couldn't fetch.”**
4. Johnny Five has retried submission more than once, including attempts with alternate sitemap path wording, but the same fetch status has been observed.

Important distinction: the green confirmation means Search Console accepted the submission request. It does **not** prove Google successfully fetched, parsed, or processed the XML. The later “Couldn't fetch” status is the processing/fetch result that needs investigation.

Do not assume this is necessarily a Google Search Console UI bug. Google documents several possible causes for this status, including temporary fetch failures, inaccessible or incorrect URLs, robots.txt restrictions, and other crawl/access issues. Some Search Central community discussions also report that this status can sometimes be misleading or persist while Google has not yet processed the sitemap. Treat that as a possibility, not a diagnosis.

## 2. Critical URL/path distinction

The sitemap is stored in the repository at:

`public/sitemap.xml`

That is a **source-code repository path**, not the public URL path.

With the Vite build pipeline, files placed in the `public/` directory are copied to the root of the build output. Therefore, the deployed sitemap URL should be:

`https://samaelsworkshop86.github.io/Synergy-Creations-/sitemap.xml`

It should **not** be submitted as any of the following:

- `https://samaelsworkshop86.github.io/Synergy-Creations-/public/sitemap.xml`
- A GitHub repository browsing URL such as `github.com/.../blob/main/public/sitemap.xml`
- A GitHub raw-content URL
- A guessed alternate path such as `/site sitemap`

The repository name/path segment `/Synergy-Creations-/` is required because this is a GitHub Pages project site. The deployed file is at the project root after that segment.

## 3. Repository implementation already inspected

The following source-level details were checked during this investigation:

### `public/robots.txt`

Current source content:

```text
User-agent: *
Allow: /

Sitemap: https://samaelsworkshop86.github.io/Synergy-Creations-/sitemap.xml
```

This allows crawling generally and advertises the expected sitemap URL.

### `public/sitemap.xml`

The source sitemap is XML using the standard sitemap namespace:

`http://www.sitemaps.org/schemas/sitemap/0.9`

It contains 19 absolute HTTPS URLs, all using the GitHub Pages project path:

- Homepage
- Portfolio and journal landing pages
- About page
- Project detail pages
- Journal detail pages

The source XML looked structurally reasonable during the repository inspection. This is not a substitute for validating the exact deployed response or Google's ability to fetch it.

### `vite.config.ts`

The Vite configuration sets the GitHub Pages base path when:

`GITHUB_PAGES === 'true'`

The configured base is:

`/Synergy-Creations-/`

### Build and deployment workflow

The repository build command is:

`vite build && node scripts/prerender-meta.mjs`

The GitHub Actions deployment workflow builds with `GITHUB_PAGES: 'true'`, checks that `dist/index.html`, `dist/sitemap.xml`, and `dist/robots.txt` exist, and then deploys the Pages artifact.

The SEO foundation and crawlability changes were previously merged in PRs #4 and #5. The source implementation is present in the repository. This investigation did not establish that the live sitemap endpoint has successfully returned a valid response to Googlebot.

## 4. What has NOT been proven yet

Do not report any of the following as confirmed until tested:

- That Google's crawler can fetch the live sitemap.
- That the deployed sitemap currently returns HTTP 200.
- That the deployed response is valid XML rather than an HTML fallback or error page.
- That the Search Console property selected is the correct property for this GitHub Pages host/path.
- That the GitHub Pages deployment currently contains the latest sitemap and robots.txt files.

A previous attempt to inspect the live URLs through an external retrieval tool returned an access/tool error. That result is inconclusive and is **not** proof that the website is down or inaccessible to Google.

## 5. Required investigation sequence for Johnny Five

Perform these checks in order. Record the exact result and timestamp for each check. Do not repeatedly edit or regenerate the sitemap before establishing which check fails.

### Step A — Confirm the exact Search Console submission URL

In Search Console, verify the submitted sitemap is exactly:

`https://samaelsworkshop86.github.io/Synergy-Creations-/sitemap.xml`

Check for:
- Missing or incorrect `/Synergy-Creations-/` project path.
- Accidental inclusion of `/public/`.
- Use of a GitHub repository/blob/raw URL instead of the public Pages URL.
- Typographical errors, whitespace, or a different filename.

### Step B — Confirm the Search Console property

Verify that the selected Search Console property covers the actual host and URL being submitted:

`https://samaelsworkshop86.github.io/Synergy-Creations-/`

Do not confuse the GitHub source repository host (`github.com`) with the public website host (`github.io`). If the property is a URL-prefix property, its prefix must encompass the submitted URL.

### Step C — Run URL Inspection / Live Test on the sitemap URL

Use URL Inspection for the exact canonical sitemap URL above and run the live test if available.

Record:
- Whether the URL can be fetched.
- Whether crawling is allowed.
- The page fetch result and exact error details, if any.
- Any redirect destination.
- Whether the response is actually XML or an HTML page.

A successful live test with crawling allowed is strong evidence that the URL is currently accessible to Google's testing infrastructure. It does not, by itself, prove that the Sitemaps report has finished processing the sitemap.

### Step D — Test the homepage separately

Inspect:

`https://samaelsworkshop86.github.io/Synergy-Creations-/`

Record whether the homepage is fetchable and whether the inspected URL belongs to the expected Search Console property. This helps distinguish a sitemap-specific issue from a broader property, host, or Pages deployment issue.

### Step E — Verify the deployed artifact

Check the current GitHub Pages deployment and confirm that its published artifact contains:

- `sitemap.xml` at the artifact root.
- `robots.txt` at the artifact root.
- The sitemap's canonical absolute URLs.
- The robots.txt Sitemap directive pointing to the canonical sitemap URL.

The expected published paths are `/sitemap.xml` and `/robots.txt` under the project base URL — not `/public/sitemap.xml` or `/public/robots.txt`.

If possible, use a normal browser or an HTTP request to check the exact live URLs and record the HTTP status, final URL after redirects, content type, and first part of the response. Do not infer success from the fact that the files exist in the GitHub source tree.

### Step F — Interpret the results

- **Live test fails / crawl disallowed / 404 / redirect error:** investigate that exact failure first. Check Pages deployment, path/base configuration, robots rules, and whether the correct artifact was published.
- **Live test succeeds, crawl allowed, and the response is valid XML:** do not rewrite the sitemap just because the Sitemaps report still says “Couldn't fetch.” Submit the exact canonical URL once, allow processing time, and monitor the report.
- **Live test succeeds but the Sitemaps report continues to say “Couldn't fetch”:** capture screenshots and timestamps, verify the property, and use Search Console's feedback/help/community support with the exact sitemap URL and live-test result. Treat a reporting/processing issue as a possibility, not an established fact.
- **A more specific error appears:** follow that error rather than repeating generic sitemap edits.

## 6. Guardrails — avoid unnecessary changes

Until the live diagnostic identifies a concrete defect:

- Do not rename the sitemap.
- Do not move it out of `public/` merely because the repository path includes that directory.
- Do not add `/public/` to the submitted URL.
- Do not create multiple alternate sitemap URLs.
- Do not repeatedly remove and re-submit the same sitemap as a troubleshooting strategy.
- Do not change the Vite base path or GitHub Pages deployment workflow without evidence that the published paths are wrong.
- Do not remove valid URLs from the sitemap solely to try to clear the Search Console status.
- Do not claim the problem is definitely a Google bug.

The next action is diagnosis and evidence collection, not a code rewrite.

## 7. Useful Google documentation / reference context

- Google Search Console Help — Sitemaps report and troubleshooting: https://support.google.com/webmasters/answer/7451001
- Google Search Central — URL Inspection tool: https://support.google.com/webmasters/answer/9012289
- Google Search Central community discussions have described cases where “Couldn't fetch” appears despite a successful live URL inspection or while Google has not yet processed a sitemap. These are useful context, not authoritative proof of the cause in this repository.

## 8. Ownership and handoff

- **Aaron:** project owner and final approver.
- **ORIN:** investigation notes, architecture review, and QA.
- **Johnny Five (J5):** perform the diagnostic checks above and report exact evidence.

Johnny Five should read this note before making any sitemap, robots.txt, SEO, Vite, or GitHub Pages changes. Report findings and proposed corrective action to Aaron before implementing changes. This document records the current investigation; it does not authorize a production code change.

---
**Last verified at source level:** 2026-12-30.  
**Live Google fetch status:** unresolved; Search Console has reportedly shown “Couldn't fetch.”
