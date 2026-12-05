# Requirements baseline

> Status: working draft based on the student's answers and the five public GitHub project descriptions. Confirm the open items at the end before treating this baseline as approved.

## Student profile details supplied

- Public name: **Daulet Yerzhanuly**.
- KBTU major: **Information Systems**.
- The student chose not to publish the previous school.
- Public email: [02.yosma@gmail.com](mailto:02.yosma@gmail.com).
- LinkedIn: [linkedin.com/in/myrfrai](https://www.linkedin.com/in/myrfrai/).
- GitHub profile: [github.com/Myrfrai](https://github.com/Myrfrai).
- Course certificates supplied: **Data Science** (Outpeer.kz); a certificate for a follow-up project related to the **Navigating Online Media and Disinformation** training. Certificate identifiers and other personal certificate details are intentionally not transcribed into the public profile.
- The student supplied a profile photo and five project-output images for the website. Do not publish the certificate PDFs.

## Target audience

- Recruiters and employers looking for an ML Engineer intern.
- Students and other people interested in connecting around software and machine learning.

## User goals

- Understand who the student is, what they study, and what ML work they have done.
- Browse the student's projects and open their source repositories.
- Contact the student through LinkedIn, GitHub, or email.

## Scope

Build an original, multi-page personal portfolio website from the student's sketch. The desktop layout has a gentle white background, a vertical left navigation panel, and a main content area. The navigation links to **Projects** and **Interests**; the student's photo, year-of-study label, and a short overview appear centered near the top of Home. Clickable Gmail, GitHub, and LinkedIn icons appear at the bottom of the sidebar. A language selector must also be available from every main page.

Planned pages and content:

1. Home: the supplied profile photo, the label **3rd-year student**, and a short overview that includes KBTU and the Information Systems major. Do not include the previous school.
2. Interests: begin with a vertical list of shortcuts in this order: **Gaming**, **Reading**, **Sport**. Each shortcut jumps to its section on the same page. Reading shows book covers with titles beneath; Gaming shows the three supplied game images and names; Sport lists the supplied personal achievements.
3. Projects: a separate page with the five current ML/data projects listed below. Stack the projects as horizontal rows: project image on the left and a concise description on the right. On narrow screens, each row can stack vertically.

The site supports Kazakh, Russian, and English on every page and is usable on desktop and mobile. Project links currently supplied:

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
| FR-01 | The site shall provide navigation between Home, Projects, and Interests pages. | Must |
| FR-02 | The Home page shall show the approved profile photo, the label “3rd-year student,” and a concise overview. | Must |
| FR-03 | The Interests page shall provide shortcut links in the order Gaming, Reading, Sport that jump to matching sections. | Must |
| FR-04 | The Projects page shall display all five supplied projects with concise descriptions based on their repositories. | Must |
| FR-05 | Each project card shall link to its corresponding public GitHub repository. | Must |
| FR-06 | The sidebar shall provide clickable Gmail, GitHub, and LinkedIn icons with accessible names and the supplied destinations. | Must |
| FR-07 | A visitor shall be able to switch between Kazakh, Russian, and English from every main page. | Must |
| FR-08 | The language switch shall keep the visitor on the corresponding page in the selected language. | Should |
| FR-09 | The portfolio shall show a short privacy statement explaining that only selected public information is shared. | Should |
| FR-10 | The Reading section shall show the three supplied book covers with each title beneath its cover. | Must |
| FR-11 | The Gaming section shall show Deadlock, The Binding of Isaac: Repentance, and Barotrauma with their supplied images. | Must |
| FR-12 | The Sport section shall list 34 pull-ups, a 70 kg bench press, and a 12 km run. | Must |

## Non-functional requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| NFR-01 | Pages shall reflow and remain usable on common mobile and desktop viewport sizes without horizontal scrolling. | Must |
| NFR-02 | Pages shall use semantic structure, keyboard-operable navigation, visible focus, readable contrast, and meaningful alternative text for informative images. | Must |
| NFR-03 | The site and public repository shall contain no unapproved personal data, passwords, tokens, or private files. | Must |
| NFR-04 | The deployed site and its links shall use HTTPS. | Must |
| NFR-05 | Essential pages and project content shall remain understandable if decorative images or effects fail to load. | Should |
| NFR-06 | Content and presentation shall be organized so translations and project entries can be maintained without duplicating unrelated layout code. | Should |
| NFR-07 | Kazakh, Russian, and English text shall be complete, reviewed, and rendered correctly using UTF-8. | Must |

## User stories and acceptance criteria

### US-01: Recruiter reviews the profile

As a recruiter, I want to understand the student's background and ML interests so I can decide whether to contact them about an internship.

- **AC-01:** Given I open Home, when the page loads, then I can see the approved profile photo, “3rd-year student,” an overview, and the navigation.
- **AC-02:** Given I read the Home overview, when it includes education or course information, then those details are approved and accurate.

### US-02: Visitor browses projects

As a visitor, I want a dedicated projects page so I can review the student's work without searching through unrelated content.

- **AC-03:** Given I am on any main page, when I select Projects, then a separate Projects page opens and displays all five supplied projects.
- **AC-04:** Given a project card is displayed, when I select its repository link, then the matching GitHub repository opens over HTTPS.

### US-03: Visitor contacts the student

As a recruiter or student, I want clear professional contact options so I can reach the student.

- **AC-05:** Given I view the sidebar, when I select a contact icon, then the matching supplied email, GitHub profile, or LinkedIn page opens, and the icon has an accessible name.

### US-04: Visitor changes language

As a Kazakh-, Russian-, or English-speaking visitor, I want to choose my language so I can understand the site.

- **AC-06:** Given I am on a main page, when I select kk, ru, or en, then the essential content and controls appear in that language.
- **AC-07:** Given I change language on a page, when the new language loads, then I remain on the corresponding page and the page language is declared correctly.

### US-05: Student peer learns about the person

As a student, I want to find the owner's interests so I can decide whether we have topics in common.

- **AC-08:** Given I open Interests, when I select Gaming, Reading, or Sport in the shortcut list, then the page jumps to the matching section.
- **AC-11:** Given I open the Reading section, when I browse its gallery, then I see the three supplied book covers with their titles below them.
- **AC-12:** Given I open Interests, when I read Gaming and Sport, then I see the three named games and the three supplied sports achievements.

### US-06: Mobile visitor uses the portfolio

As a visitor using a phone, I want to navigate and read project cards comfortably so I can review the portfolio on the go.

- **AC-09:** Given I open each main page on a mobile viewport, when I navigate and inspect the content, then text and controls remain readable and usable without horizontal scrolling.
- **AC-10:** Given I navigate with a keyboard, when I move through the page, then links and language controls receive visible focus and can be activated.

## Backlog and iterations

| Iteration | Priority order | Deliverable |
| --- | --- | --- |
| 1 - Requirements and design | Confirm public content and contacts; finalize requirements; prepare sitemap, desktop/mobile wireframes, and diagrams. | Requirements baseline approved at Checkpoint 01; design package ready for Checkpoint 02. |
| 2 - Core portfolio | Build Home, Projects, and Interests pages; add the sidebar, profile overview, five project rows, social icons, and kk/ru/en switching. | Usable local prototype for Checkpoint 03. |
| 3 - Quality and launch | Review privacy and accessibility; test links, translations, mobile layout, and HTTPS; fix defects; deploy to InfinityFree; prepare report and evidence. | Tested HTTPS release and launch evidence for Checkpoints 04-05. |

## Open items to confirm with the student

- Any additional education details, achievements, completed subjects, extracurricular activities, or future plans the student wants in the Home overview.
- Confirm the preferred profile-photo crop and that each project image is paired with the intended repository.
- Confirm that each project description accurately reflects the student's contribution.
- Confirm the Home / Projects / Interests structure and desktop/mobile treatment of the sidebar.
