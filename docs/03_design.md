# Design

> Status: design draft transcribed from the student's sketches. The implementation is in `site/`.

## Sitemap and wireframes

```text
Home
├── Projects
└── Interests

Persistent sidebar
├── Home / profile
├── Projects
├── Interests
├── Language selector: kk / ru / en
└── Gmail / GitHub / LinkedIn icons
```

### Home page sketch

- Gentle white background.
- Vertical navigation panel on the left on desktop.
- Centered near the top of the main area: profile photo, followed by the label **3rd-year student**.
- Under the photo and label: a short personal overview that identifies the student as an Information Systems major at KBTU. Do not show the previous school.
- Sidebar links: **Projects** and **Interests**.
- Do not show a separate name wordmark in the upper-left corner or a repeated privacy line at the bottom of pages.
- At the bottom of the sidebar: clickable Gmail, GitHub, and LinkedIn icons. These represent the three contact links; they are not decorative diamonds.
- Add a visible language selector to the sidebar so the required language switching is available on every page.

### Projects page sketch

- Keep the same white background and left navigation.
- Selecting **Projects** opens a separate page.
- Show project entries as vertically stacked horizontal rows. Each row has a project image on the left and a concise description on the right.
- Use the five supplied project repositories and pair each image with the correct project. Each entry links to its matching GitHub repository.
- On narrow screens, stack an entry's image and description vertically so the text remains readable.

### Interests page sketch

- Keep the same page shell and navigation.
- Begin with a vertical shortcut list in this order: **Gaming**, **Reading**, **Sport**. Each link jumps to its section on the page.
- Reading: display the supplied book covers with book titles beneath them.
- Gaming: display the supplied images and names for Deadlock, The Binding of Isaac: Repentance, and Barotrauma.
- Sport: list 34 pull-ups, a 70 kg bench press, and a 12 km run.

## UML diagrams

Not drafted yet. Add diagram sources after the sitemap and page responsibilities are confirmed.

## Architecture and page structure

Not selected yet. Keep the site static and small unless the requirements change. The design currently needs Home, Projects, and Interests routes/pages, shared navigation, a shared language control, and project-list entries.

## Navigation

- Sidebar links navigate to Home, Projects, and Interests.
- Gmail uses a `mailto:` link; GitHub and LinkedIn use the supplied HTTPS URLs.
- Give each icon an accessible name so its destination is clear to assistive technology.
- On mobile, adapt the sidebar into a compact menu while keeping navigation, language selection, and contact links reachable.

## Language switching

Provide Kazakh, Russian, and English choices on every page. Switching language should keep the visitor on the equivalent page and update the page language declaration. Translate navigation, all essential page content, contact labels, and metadata.

## Storage

No database or user data storage is planned. Profile and project content will be static site content.

## Design decisions and trade-offs

1. **Separate Projects page:** This keeps the landing page focused on the student and gives project descriptions room to breathe. It adds a page transition, so the sidebar should remain consistent across pages.
2. **Project rows with image and description:** This matches the supplied sketch and makes each project easy to scan. On phones, rows need to stack vertically to avoid cramped text.
3. **Contact icons in the sidebar:** This makes contact options visible throughout the site. Icons need accessible labels and should be recognizable as Gmail, GitHub, and LinkedIn.
4. **White background and restrained color:** This follows the sketch and keeps attention on the profile and project visuals. Check text contrast when choosing final colors.

## Reused components

No external design components selected. The student's profile photo and five project screenshots are included in `site/assets/`. Certificate PDFs are not included.
