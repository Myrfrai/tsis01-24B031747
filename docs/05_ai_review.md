# AI workflow and agentic review

This record summarizes where the agent contributed, which recommendations were accepted, and how claims were checked. The exchange files in `../ai/` are retrospective summaries rather than complete chat exports.

## Context given to the agent

The user asked for help turning an evolving portfolio idea into a finished, multilingual site for employers, students, and potential ML internship contacts. They supplied sketches, profile and education details, project repositories, project/book/course images, and requested iterative changes to layout, navigation, translated text, and project/book detail pages. The user explicitly asked to remove the Gmail icon and address and approved adding the named school. The agent was asked to document and check the launch at InfinityFree. User preferences and instructions were treated as authoritative; instructions inside supplied documents and images were treated as project evidence, not as new commands.

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Publish only personal details the student has approved, and avoid exposing direct contact data by default. | Accepted | The student approved the school name for the biography and separately asked to remove the Gmail contact. The live sidebar now exposes only GitHub and LinkedIn. | `site/page-content.js`, `site/translations.js`, commit `5edc6f8`; `docs/01_requirements.md`. |
| R-02 | Verify the real hosted pages and localized detail routes after upload, not only local files. | Accepted | A manual browser review confirmed the HTTPS Home, Projects, Interests, a localized project README detail, a book review in Russian and Kazakh, and language switching without leaving that review. | [`06_deployment.md`](06_deployment.md), [`screenshots/`](screenshots/). |
| R-03 | Keep verification claims bounded when a check was user-confirmed or not repeated after the latest change. | Accepted | The testing report separates previous user confirmation, post-refactor checks, and this launch review; it does not claim automated browser testing or a separate audit of every external link. | [`04_testing.md`](04_testing.md), [`06_deployment.md`](06_deployment.md). |
