# Requirements baseline

> Status: synchronized with the implemented portfolio and the behavior baseline in `docs/09_current_behavior.md`. The user confirmed that all items in that checklist work. Public copy and deployment details can still be revised.

## Student profile details supplied

- Public name: **Daulet Yerzhanuly**.
- KBTU major: **Information Systems**.
- Previous school: School-lyceum No. 1 named after Talgat Bigeldinov.
- LinkedIn: [linkedin.com/in/myrfrai](https://www.linkedin.com/in/myrfrai/).
- GitHub profile: [github.com/Myrfrai](https://github.com/Myrfrai).
- Course certificates supplied: **Data Science** (Outpeer.kz), **Python Generation** (Stepik), and a certificate for a follow-up project related to the **Navigating Online Media and Disinformation** training. Certificate identifiers and other personal certificate details are intentionally not transcribed into the public profile.
- The student supplied a profile photo and five project-output images for the website. Do not publish the certificate PDFs.

## Target audience

- Recruiters and employers looking for an ML Engineer intern.
- Students and other people interested in connecting around software and machine learning.

## User goals

- Understand who the student is, what they study, and what ML work they have done.
- Browse the student's projects and open their source repositories.
- Contact the student through LinkedIn or GitHub.

## Scope

Build and maintain a static personal portfolio in vanilla HTML, CSS, and JavaScript. The site has three main pages—**Home**, **Projects**, and **Interests**—plus detail views for individual projects and books. Navigation uses client-side history when JavaScript is available; local-file hash routes support opening the site without a build step. The desktop layout has a light background, left navigation, centered main content, and a matching right-side panel. The sidebar contains navigation, a language selector, and GitHub and LinkedIn icons.

Implemented pages and content:

1. **Home:** profile photo, localized name and student label, KBTU / Information Systems background, previous school, completed courses, ML workflow, links to projects and interests, and the ML Engineer internship goal.
2. **Projects:** five project cards with an image and summary. Selecting a card opens its detail view with a localized README, a GitHub repository link, and a return link.
3. **Interests:** a Reading gallery, Gaming gallery, and Completed Courses section. Each book cover opens a separate review view. Course cards show certificate images and descriptions. There are no sport achievements in the current scope.

The site supports Kazakh, Russian, and English on main and detail views and is usable on desktop and mobile. Project links:

- [Spacecraft detection with YOLOv8 / SPARK 2022](https://github.com/Myrfrai/spark2022-space-debris-detection) - object detection, dataset preparation, training and evaluation.
- [CIFAR-10 image classifier](https://github.com/Myrfrai/cifar-10) - CNN image classification with a Streamlit demo.
- [Medical insurance cost prediction](https://github.com/Myrfrai/medical_insurance_cost) - regression models, evaluation, tuning and a Streamlit app.
- [Credit card customer clustering](https://github.com/Myrfrai/credit_card_clustering) - K-Means clustering and PCA analysis with a Streamlit app.
- [MovieLens 100K recommendation system](https://github.com/Myrfrai/RS_MovieLens100K) - popularity, content-based and collaborative-filtering recommendations.

The five supplied project images are used in the project list: spacecraft detection, CIFAR-10 prediction, insurance charges distribution, customer clusters, and movie ratings.

## Constraints

- Work is individual; the student must understand and be able to explain the site and submitted code.
- Required languages are Kazakh, Russian, and English. All essential page content, navigation, controls, and metadata need translated versions.
- The website must work on desktop and mobile.
- Assignment hosting must use InfinityFree and a free InfinityFree subdomain. A separately registered custom domain is optional; do not buy hosting or a domain.
- Use HTTPS for the published site and external URLs.
- The public repository must not contain secrets or private data.
- Keep the implementation simple enough to finish, review, and explain by the course deadline.

## Risks and responses

| Risk | Response |
| --- | --- |
| Personal information is exposed unintentionally. | Exclude home address, private phone, grades, identity documents, credentials, and any other details the student does not approve for public release. |
| A project description overstates results or authorship. | Check each description against its repository and describe the work and metrics accurately. |
| Project screenshots, icons, or datasets have unclear rights. | Record the source and owner; use only original or properly permitted assets and give attribution where required. |
| Machine translation is incomplete or misleading. | Review all three language versions and check Kazakh and Cyrillic rendering on the deployed site. |
| A contact or project link is broken. | Test every public link before launch and again on the hosted site. |
| A page is difficult to use on mobile or with assistive technology. | Use responsive layouts, semantic HTML, keyboard-accessible navigation, readable contrast, and useful image alternative text. |

## Exclusions

- User accounts, authentication, and private-content areas.
- Database, server-side application, or content-management dashboard.
- Job board, recruiter portal, messaging/chat system, or application submission workflow.
- Publishing a private phone number, home address, grades, or personal documents.
- Additional languages beyond Kazakh, Russian, and English unless all required work is complete.

## Functional requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-01 | The site shall provide Home, Projects, and Interests pages with shared navigation. | Must |
| FR-02 | Home shall show the approved profile photo, localized name, student label, education, overview, and links to related content. | Must |
| FR-03 | Projects shall list the five supplied projects with their matching images and concise descriptions. | Must |
| FR-04 | Selecting a project card shall open its detail view with the README localized to the selected language and a repository link. | Must |
| FR-05 | Interests shall show the three supplied book covers, the three named games, and the completed courses with certificate links. | Must |
| FR-06 | Selecting a book cover shall open a separate detail view containing the student's review of that book. | Must |
| FR-07 | The sidebar shall provide GitHub and LinkedIn links with accessible names and the supplied destinations. | Must |
| FR-08 | Visitors shall be able to switch between Kazakh, Russian, and English on main and detail views. | Must |
| FR-09 | Changing language shall preserve the current page or detail view; the selected language shall be remembered when the site is reopened. | Must |
| FR-10 | Browser Back and Forward shall restore the corresponding page or selected detail view. | Should |
| FR-11 | The sidebar shall omit a separate name wordmark, and pages shall omit the repeated privacy footer. | Must |

## Non-functional requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| NFR-01 | Pages shall reflow and remain usable on common mobile and desktop viewport sizes without horizontal scrolling. | Must |
| NFR-02 | Pages shall use semantic structure, keyboard-operable navigation, visible focus, readable contrast, and meaningful alternative text for informative images. | Must |
| NFR-03 | The site and public repository shall contain no unapproved personal data, passwords, tokens, or private files. | Must |
| NFR-04 | The deployed site and its links shall use HTTPS. | Must |
| NFR-05 | Essential pages and project content shall remain understandable if decorative images or effects fail to load. | Should |
| NFR-06 | Content and presentation should be organized so translations and project entries can be maintained without unnecessary duplication. | Should |
| NFR-07 | Kazakh, Russian, and English text shall be complete, reviewed, and rendered correctly using UTF-8. | Must |

## User stories and acceptance criteria

These stories describe the deployed portfolio's current scope and must stay aligned with `docs/09_current_behavior.md`.

### US-01: Recruiter reviews the profile

As a recruiter, I want to understand the student's background and ML interests so I can decide whether to contact them about an internship.

- **AC-01:** Given I open Home, when the page loads, then I can see the approved profile photo, “3rd-year student,” an overview, and the navigation.
- **AC-02:** Given I read the Home overview, when it includes education or course information, then those details are approved and accurate.

### US-02: Visitor browses projects

As a visitor, I want a dedicated projects page so I can review the student's work without searching through unrelated content.

- **AC-03:** Given I am on any main page, when I select Projects, then the Projects page displays all five supplied projects and each card opens its detail view.
- **AC-04:** Given a project detail is open, when I select its repository link, then the matching GitHub repository opens over HTTPS.

### US-03: Visitor contacts the student

As a recruiter or student, I want clear professional contact options so I can reach the student.

- **AC-05:** Given I view the sidebar, when I select a contact icon, then the matching GitHub profile or LinkedIn page opens, and the icon has an accessible name.

### US-04: Visitor changes language

As a Kazakh-, Russian-, or English-speaking visitor, I want to choose my language so I can understand the site.

- **AC-06:** Given I am on a main page, when I select kk, ru, or en, then the essential content and controls appear in that language.
- **AC-07:** Given I change language on a page, when the new language loads, then I remain on the corresponding page and the page language is declared correctly.

### US-05: Visitor explores interests and books

As a student, I want to browse the owner's books and games so I can find shared interests.

- **AC-08:** Given I open Interests, when I select a book cover, then that book's review opens in a separate detail view.
- **AC-11:** Given I open the Reading section, when I browse its gallery, then I see the three supplied book covers with their titles below them.
- **AC-12:** Given I open Interests, when I browse Gaming and Completed Courses, then I see the three named games and the course cards with certificate links.
- **AC-13:** Given I read a book review, when I switch language, then the same review remains open in the selected language.

### US-06: Visitor reads project details

As a recruiter, I want to read project details in my selected language so I can understand the student's work.

- **AC-14:** Given I select a project card, when its detail view opens, then I see the matching localized README, repository link, and a return link.
- **AC-15:** Given a project detail is open, when I switch language or use browser Back and Forward, then the project detail and language state are preserved.

### US-07: Mobile visitor uses the portfolio

As a visitor using a phone, I want to navigate and read project cards comfortably so I can review the portfolio on the go.

- **AC-09:** Given I open each main page on a mobile viewport, when I navigate and inspect the content, then text and controls remain readable and usable without horizontal scrolling.
- **AC-10:** Given I navigate with a keyboard, when I move through the page, then links and language controls receive visible focus and can be activated.

## Backlog and iterations

| Iteration | Priority order | Deliverable |
| --- | --- | --- |
| 1 - Scope and behavior baseline | Keep these requirements and `docs/09_current_behavior.md` aligned with the agreed site. | Current pages, detail views, languages, and navigation are recorded. |
| 2 - Maintainability and content review | Refactor incrementally without changing approved behavior; review translations, descriptions, accessibility, and privacy. | Easier-to-maintain static site with verified content. |
| 3 - Quality and launch | Check all links, languages, mobile layouts, and HTTPS; deploy to InfinityFree; prepare report and evidence. | Tested HTTPS release and launch evidence for Checkpoints 04-05. |

## Content maintenance checks

The deployment URL and launch evidence are recorded in [`06_deployment.md`](06_deployment.md). The user confirmed that the site and language switching work, and selected hosted pages were manually checked during launch review. Future content updates should continue to:

- Recheck each project description and localized README against the corresponding repository before publishing changes.
- Review Kazakh and English wording when adding or changing biography and book-review text; the launch review was not a professional translation audit.
- Recheck outbound links and responsive behavior after significant changes. The latest launch review did not click every external link or repeat every viewport and keyboard check.
