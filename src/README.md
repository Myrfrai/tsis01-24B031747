# Source code map

The portfolio is a static site, so the files in [`../site/`](../site/) are both its editable source and its deployable website. The user uploads the contents of `site/` directly to InfinityFree `htdocs`.

This folder is an index, not a second copy of the application. Keeping one authoritative copy avoids the `src/` and deployment copy becoming inconsistent.

## Main source files

- [`index.html`](../site/index.html), [`projects.html`](../site/projects.html), [`interests.html`](../site/interests.html) - page entry points.
- [`site.js`](../site/site.js) - route handling, browser history, rendering, and language state.
- [`page-content.js`](../site/page-content.js) - shared shell and page templates.
- [`translations.js`](../site/translations.js) - interface and profile copy in Kazakh, Russian, and English.
- [`project-readmes.js`](../site/project-readmes.js) and [`project-readmes-localized.js`](../site/project-readmes-localized.js) - project detail content.
- [`book-reviews.js`](../site/book-reviews.js) - localized book reviews.
- [`styles.css`](../site/styles.css) - layout, visual styles, and responsive rules.
- [`assets/`](../site/assets/) and [`readmes/`](../site/readmes/) - media and Markdown project source content.
