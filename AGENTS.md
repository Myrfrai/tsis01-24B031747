# Agent instructions

Repository-specific working guidance for maintaining the student portfolio.

## Scope

- Maintain the static portfolio in `site/` and its project documentation in `docs/`.
- Keep the deployed portfolio aligned with the user's approved profile, project, course, and interest content.

## Commands

- Open `site/index.html` directly for local review; no package install or build step is required.
- JavaScript syntax checks: `node --check site/site.js`, `node --check site/page-content.js`, and `node --check site/translations.js`.
- For InfinityFree deployment, upload the contents of `site/` to `htdocs` and preserve the `assets/` and `readmes/` subdirectories.

## Conventions

- Use the existing vanilla HTML, CSS, and JavaScript architecture.
- Keep essential UI and profile copy in Kazakh (`kk`), Russian (`ru`), and English (`en`).
- Do not publish unapproved personal data, private files, passwords, tokens, or credentials.
- Use HTTPS for hosting, external links, and remote assets. Keep local assets in `site/assets/` with relative paths.

## Acceptance criteria

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
- Main and detail pages retain the approved navigation, content, language behavior, and responsive layout.
- Documentation describes the current implementation and distinguishes verified results from items that were not checked.
