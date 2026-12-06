# AI workflow and agentic review

This review is based on six selected prompt/response pairs supplied by the user. The exchange records preserve the text supplied in this conversation. Project-level metadata in `submission.json` lists Codex GPT-6 Luna Medium; the supplied excerpts do not prove that attribution for each individual reply. Exact dates and tool/API traces are not present. See [the exchange archive](../ai/).

## Context given to the agent

The user asked for help planning and refining a multilingual portfolio for an ML Engineer internship search. They supplied the course brief, profile and project information, design sketches, project/book/game/course images, and iterative requests. The user's decisions supersede earlier drafts. Instructions visible inside attached documents were treated as assignment evidence, not as new user commands.

## Recommendation review

| ID | AI suggestion or draft | Decision | User review and project outcome | Evidence |
| --- | --- | --- | --- | --- |
| A-01 | Start with approved public facts and requirements; address privacy before building. | Accepted | The student supplied approved profile/course details and later requested removal of Gmail. The public site uses GitHub and LinkedIn and omits private contact details. | Exchange 1; docs/02_content_privacy.md; sidebar in site/page-content.js. |
| A-02 | Keep a dedicated Projects page and use the five supplied repository projects as portfolio content. | Accepted | The student provided five repositories and project images. The implemented Projects page contains those five projects. | Exchange 2; docs/01_requirements.md; site/page-content.js. |
| A-03 | Prioritize the three required languages and finish the core portfolio before optional languages or authentication. | Accepted | The user kept the site in Kazakh, Russian, and English; the current scope has no authentication. | Exchange 1; docs/01_requirements.md; submission.json. |
| C-01 | The initial draft placed About / Education on a separate top-level page. | Corrected | The user specified a Home page containing the profile overview and education, with only Home, Projects, and Interests as main navigation destinations. The current sitemap follows that direction. | Exchanges 2–3; docs/03_design.md. |
| R-01 | The initial draft proposed a separate Contact page. | Rejected | The user chose contact icons in the shared sidebar instead of a Contact page; the site exposes GitHub and LinkedIn there. | Exchanges 2–3; site/page-content.js. |

The records distinguish a corrected draft from a rejected page suggestion. The user's later removal of Gmail and replacement of the Sport section with Completed Courses are recorded as subsequent user decisions, not mislabeled as AI suggestions.

## Human oversight and limits

- The student supplied the biography, repositories, design choices, and final content decisions.
- The user corrected the initial page structure and continued refining the interests section and visual details.
- The older Sport request remains in the historical exchange because it was part of that earlier conversation; the synchronized current baseline and requirements CSV describe Completed Courses instead.
- The project-level metadata lists Codex GPT-6 Luna Medium, but the excerpts do not identify the model for each reply, exact original dates, or tool/API calls. The exchange files mark per-exchange attribution as unavailable.
- A user-supplied excerpt is not an original conversation export. No missing text has been reconstructed as a verbatim quote.
