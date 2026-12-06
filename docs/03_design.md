# Design

> Status: describes the implemented static portfolio in `site/`.

## Audience and purpose

The portfolio is for employers and students. It presents Daulet Yerzhanuly's Information Systems studies at KBTU, machine-learning work, completed courses, interests, and contact links. Its main goals are to help visitors review his ML projects and make professional contact.

## Sitemap and navigation

```mermaid
flowchart TD
  Home[Home]
  Projects[Projects list]
  Interests[Interests]
  Project[Project detail and localized README]
  Book[Book review]
  Home <--> Projects
  Home <--> Interests
  Projects --> Project
  Interests --> Book
```

The shared sidebar links to Home, Projects, and Interests and contains the language selector and GitHub and LinkedIn links. Project details keep Projects active; book reviews keep Interests active. Detail pages provide a link back to their parent list.

Editable Mermaid source files for the navigation, static-site architecture, deployment flow, use case, and component structure are maintained in [`diagrams/`](diagrams/). Low-fidelity desktop and mobile wireframes are recorded in [`diagrams/04_wireframes.md`](diagrams/04_wireframes.md).

Hosted detail URLs use `projects.html?project=<slug>` and `interests.html?book=<slug>`. When the site is opened from local files, hash routes are used instead. Navigation uses the History API and renders the requested page without a full document reload when JavaScript is available. Browser Back and Forward restore the route and detail selection.

## Pages and content

The shared shell links the three primary pages, while each project and book can open a focused detail view.

### Home

The home page presents the profile photo, year-of-study label, name and education, previous school (Школа-лицей № 1 имени Талгата Бигельдинова), course background, practical machine-learning workflow, project link, internship goal, and links to interests and completed courses. The overview has enough vertical space to scroll below the text.

### Projects

The projects page lists five projects as consistent horizontal cards with an image and concise description: spacecraft debris detection, CIFAR-10 classification, medical insurance cost prediction, credit-card customer clustering, and MovieLens recommendations. Each card opens an internal detail page with a localized README, repository link, and return navigation.

### Interests

The interests page contains book covers, games (Deadlock, The Binding of Isaac: Repentance, and Barotrauma), and completed courses with certificate links. Clicking a book opens its separate review page. The three reviews are for *One Flew Over the Cuckoo's Nest*, *1984*, and *The Great Gatsby*.

### Languages

Russian, Kazakh, and English are available on every page. Navigation labels, page content, project READMEs, book reviews, and relevant image text are localized. The selected language persists across page transitions and is restored on reopening the site.

## Layout and responsive behavior

On wide screens, the centered layout has three columns: a 256 px left sidebar, flexible main content, and a 256 px right panel. The sidebar remains sticky. At widths up to 1024 px, the layout becomes one column, the right panel is hidden, and the sidebar becomes a compact top bar. Project and course cards stack their media and text vertically on narrow screens. Images retain their aspect ratio and fit their available width.

## Architecture

The site is plain HTML, CSS, and JavaScript; it has no framework, package installation, build step, backend, or database. The three HTML entry files load shared scripts and provide the app mount point. `page-content.js` defines the shared shell and page markup; `site.js` handles rendering, route changes, browser history, and language updates. `translations.js`, `project-readmes-localized.js`, and `book-reviews.js` hold localized content; project and book metadata are maintained as static data in the site scripts.

```mermaid
classDiagram
  class EntryPages {
    index.html
    projects.html
    interests.html
  }
  class SiteController {
    site.js
    resolve route
    render page
    manage history and language
  }
  class PageContent {
    page-content.js
    shared shell
    page templates
  }
  class LocalizedContent {
    translations.js
    project-readmes-localized.js
    book-reviews.js
  }
  class StaticAssets {
    profile and project images
    book covers and certificates
  }
  EntryPages --> SiteController : load
  SiteController --> PageContent : render
  SiteController --> LocalizedContent : select language content
  PageContent --> StaticAssets : display
```

The standalone component diagram is in [`diagrams/06_component_class.mmd`](diagrams/06_component_class.mmd); the visitor actions are in [`diagrams/05_use_case.mmd`](diagrams/05_use_case.mmd). These editable source diagrams and the wireframes document the implemented layout and interaction paths, rather than proposing new site features.

## Data, privacy, and external links

The portfolio content and images are static. The site does not request or store visitor-submitted data and has no sign-in. The selected display language is kept in browser storage. Contact links point to GitHub and LinkedIn; project repository links use HTTPS. The portfolio does not publish a direct email address.

## Design decisions

1. Separate list and detail views give project READMEs and book reviews room for full content while preserving a return path.
2. A shared rendered shell keeps navigation and language controls consistent across pages.
3. Static content keeps hosting simple and avoids collecting visitor data, at the cost of requiring code edits to update portfolio content.
4. Responsive single-column cards prioritize readable descriptions and undistorted images on phones.
