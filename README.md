# Daulet Yerzhanuly — personal portfolio

A static portfolio for recruiters, employers, students, and people interested in connecting around software and machine learning.

## Current scope

The portfolio has three main pages—Home, Projects, and Interests—with detail views for five ML/data projects and three book reviews. It also includes completed courses and certificate links. The interface and content support Kazakh, Russian, and English.

## Run locally

Open `site/index.html` in a browser with JavaScript enabled. The site uses vanilla HTML, CSS, and JavaScript; no package installation or build step is required. Project and book detail views support query routes when hosted and hash routes when opened as local files.

## Repository map

- `site/index.html` — Home entry point and document metadata.
- `site/projects.html` — Projects page and project detail entry point.
- `site/interests.html` — Interests, book gallery, and book detail entry point.
- `site/site.js` — language-switching behavior, rendering, and client-side navigation.
- `site/translations.js` — interface, project, course, and overview text in Kazakh, Russian, and English.
- `site/page-content.js` — shared sidebar, page templates, and project/book metadata; the single source for rendered site markup.
- `site/project-readmes.js` — English project README content.
- `site/project-readmes-localized.js` — Russian and Kazakh project README content.
- `site/book-reviews.js` — book reviews in Kazakh, Russian, and English.
- `site/readmes/` — source Markdown files for project READMEs.
- `site/styles.css` — shared layout, detail views, and responsive styles.
- `site/assets/` — profile, project, book, game, and certificate images.
- `src/README.md` — source-code map; the authoritative static-site source is kept in `site/`, which is also the upload-ready directory.
- `docs/01_requirements.md` — current requirements and acceptance criteria.
- `docs/02_content_privacy.md` — approved public content, privacy choices, and risks.
- `docs/03_design.md` — page structure, architecture, navigation, and responsive behavior.
- `docs/04_testing.md` — recorded automated and manual checks, including their limits.
- `docs/05_ai_review.md` — AI workflow and review decisions.
- `docs/06_deployment.md` — live URL, launch checks, and screenshots.
- `docs/07_reflection.md` — project reflection.
- `docs/08_checkpoints.md` — requirements-to-launch checkpoints.
- `docs/09_current_behavior.md` — behavior baseline and refactor checklist.
- `ai/` — retrospective summaries of representative project exchanges; these are not verbatim transcripts.
- `submission/README.md` — submission package status and files still to export.

## Hosting and privacy

The course deployment target is InfinityFree with a free subdomain. Use HTTPS for the published site and public web links. This repository is public: do not commit passwords, tokens, test logins, certificate PDFs, or other private data.

In `submission.json`, `group` must be exactly one of: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17`.
