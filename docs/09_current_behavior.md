# Current behavior baseline

Use this checklist before and after refactoring. Preserve the listed behavior unless a change is approved separately. This records the implementation as it exists now; unchecked items have not been manually verified in this baseline.

## Pages and navigation

- [1] The site opens from `site/index.html` without a package install or build step.
- [1] The sidebar navigates between Home, Projects, and Interests without a full page reload when JavaScript is available.
- [1] Browser Back and Forward restore the page and any selected project or book detail.
- [1] A project card opens its project detail; the detail has a localized README, repository link, and return link.
- [1] A book cover opens a separate review page; the review has a return link to Interests.
- [1] Direct project and book detail URLs work on the hosted site. When opened as local files, their hash routes work.
- [1] The Interests navigation item remains active while viewing a book review; Projects remains active on project details.

## Content

- [1] Home shows the profile, year-of-study label, education, course background, ML workflow, project link, career goal, interests, and course link.
- [1] Projects contains five entries: spacecraft detection, CIFAR-10 classification, insurance cost prediction, customer clustering, and MovieLens recommendations.
- [1] Interests contains the three book covers, three games, and three completed courses with certificate links.
- [1] The book detail pages contain reviews for *One Flew Over the Cuckoo’s Nest*, *1984*, and *The Great Gatsby*.
- [1] Contact icons point to the user's GitHub and LinkedIn profiles; no direct email link is published.

## Languages

- [1] Russian, Kazakh, and English can be selected on every page.
- [1] The selected language is saved and restored after reopening the site.
- [1] Page labels, metadata, book reviews, project descriptions, and project READMEs follow the selected language.
- [1] Changing language on a detail page keeps that detail page open.

## Layout and accessibility

- [1] Desktop layout has left navigation, main content, and the right-side panel.
- [1] Pages remain readable and usable on mobile without horizontal scrolling.
- [1] Links and language controls are keyboard operable and have visible focus states.
- [1] Informative images have localized alternative text.

## Refactor verification record

Record manual checks here after establishing the baseline and after each refactor stage:

| Date | Pages / languages checked | Result | Notes |
| --- | --- | --- | --- |
| 2026-12-06 | All checklist items | Passed | User confirmed that every item works. |
| 2026-12-06 | Site rendering and language switching after markup refactor | Passed | User confirmed that the site and language switching work normally. |
