# Testing, security and quality

> Updated: 2026-12-06. Results distinguish source-level checks from live-browser observations and items that still need a full manual run.

## Automated checks

| Check | Result | Notes |
| --- | --- | --- |
| JavaScript syntax: `node --check site/site.js` | Passed | No syntax errors reported. |
| JavaScript syntax: `node --check site/page-content.js` | Passed | No syntax errors reported. |
| JavaScript syntax: `node --check site/translations.js` | Passed | No syntax errors reported. |
| JavaScript syntax: `node --check site/project-readmes-localized.js` | Passed | No syntax errors reported. |
| JavaScript syntax: `node --check site/book-reviews.js` | Passed | No syntax errors reported. |
| Acceptance-criteria source checks | 15 assertions passed; 12 criteria pass and 3 remain partial | One-off Node assertions check all 15 AC mappings for data, templates, locale maps, links, route handlers, focus rules, breakpoints, and referenced local assets. Three criteria still need runtime checks beyond the passing source assertions. The exact mapping and outcomes are in [`tests.csv`](tests.csv). |
| `git diff --check` | Passed | No whitespace errors reported. |

No automated test framework or build command is configured. The site is opened directly from its HTML entry page.

## Manual user testing

| Date | Area | Result | Evidence and limits |
| --- | --- | --- | --- |
| 2026-12-06 | Existing behavior checklist | Passed | User confirmed all items in [`09_current_behavior.md`](09_current_behavior.md), including navigation, detail routes, localized content, mobile layout, and keyboard operation. This confirmation predates the latest shared-markup refactor. |
| 2026-12-06 | Site rendering and language switching after shared-markup refactor | Passed | User reported that the site and language switching work normally. This is the post-refactor check confirmed in the conversation. |
| 2026-12-06 | Published Home page | Passed | Opened the live HTTPS Home page in a browser and inspected its accessibility snapshot. Photo, student label, localized profile copy, navigation, language selector, GitHub, LinkedIn, and links to related pages were exposed. |
| 2026-12-06 | Remaining acceptance criteria | Partial | Source and asset checks are recorded in [`tests.csv`](tests.csv). Direct HTTPS requests to the public host failed DNS resolution in this execution environment, so Projects/Interests, detail-route behavior, mobile overflow, keyboard traversal, external-link activation, and browser history were not re-run end-to-end in this pass. |

The 15 criteria have a traceability row in `tests.csv`. The source checks are useful for coverage, but they are not substitutes for runtime acceptance testing. Previously recorded user confirmation and the earlier launch review remain separate evidence. A new full browser run is still needed for the partial items above.

## Defects and corrections

No new defect was reported during the latest refactor verification. Previously reported visual and navigation issues were addressed in the implementation; see [`09_current_behavior.md`](09_current_behavior.md) for the current behavior baseline. Browser automation was not available in this pass. The course requirement for a manual check by another person is not evidenced in the repository yet; do not count the author's or agent's checks as that independent review.

## HTTPS, input validation, secrets, authentication, failure handling, backup

- The site is static and has no forms, visitor-submitted content, backend, or authentication. Input validation for visitor data is therefore not applicable to the current scope.
- The selected language is stored in the browser. No visitor profile or account data is collected by the site.
- The published site and its main/detail routes opened over HTTPS during the browser check in [`06_deployment.md`](06_deployment.md). The browser accepted the HTTPS connection; certificate details and the hosting provider's server configuration were not separately audited. No direct email address is published.
- No separate secrets scan, penetration test, backup restore, or deployment failure test was performed. Do not put private credentials or personal documents into the public repository; publish only profile details and assets intentionally selected for the portfolio.

## Test status summary

- **12 acceptance criteria:** source-level checks passed. AC-01, AC-02, and AC-05 also have a live Home accessibility-snapshot observation.
- **3 acceptance criteria:** partial because responsive rendering, keyboard-only traversal, and browser-history behavior were not fully exercised end-to-end during this pass.
- **Independent manual tester:** still needs to be recorded to satisfy the course requirement.
- **Hosted routes:** direct requests to the public hostname failed DNS resolution from this environment. That does not establish that the site itself is down; it limits this verification run.
