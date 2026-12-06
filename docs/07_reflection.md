# Reflection (400-600 words)

This reflection follows the project from requirement discovery through deployment.

## From first prompt to launch

I began with a broad goal: create a personal portfolio that helps employers understand my background as an Information Systems student and lets other students connect with me. At first, the scope was unclear. I gradually turned it into three main sections: Home, Projects, and Interests. I chose a static site because the content is mostly text, images, and links; it does not need accounts or a database.

The first design came from simple sketches. I wanted a calm background, a persistent navigation panel, a profile and overview on Home, and project cards with an image beside a description. I refined the layout through several iterations, including the matching side panels, card proportions, language control, and mobile layout. Later, I added separate detail views for project READMEs and book reviews. This made the portfolio easier to browse without putting every detail on the landing page.

The implementation uses HTML, CSS, and JavaScript without a framework or build step. The shared page shell and page content were consolidated so that navigation and the three language versions behave consistently. Project descriptions, course certificates, book reviews, and interface text are available in Kazakh, Russian, and English. I also revised the profile copy as my preferences changed, including adding my school and removing the direct Gmail contact. GitHub and LinkedIn remain as public contact links.

## What I verified

I checked the live site at [24b031747.freedev.app](https://24b031747.freedev.app/) after the initial upload of the website files to InfinityFree. At that time the source folder was named `site/`; it has since been renamed to `src/` without changing the site files. The Home page opens over HTTPS and shows the current profile and biography. The navigation opens Projects and Interests. I opened a project detail and confirmed that its README, repository link, and return link appeared. I also opened a book review and changed the language between Kazakh and Russian while keeping the same review open. English and Kazakh Home pages were visible during the launch review. Screenshots of the three main pages are included in `docs/screenshots/`.

Before launch, I confirmed that the JavaScript files parse and that the repository diff has no whitespace errors. I do not have an automated browser test suite, so the route and language checks were manual. I had previously reviewed the responsive layout on a phone and confirmed the behavior checklist with the user; that checklist is recorded in `docs/09_current_behavior.md`.

## Remaining limitations

The portfolio is static, so changing a project, translation, or review requires editing and uploading files. The free hosting plan and provider subdomain are convenient for the course but do not provide the same control as a paid custom domain. I did not configure uptime monitoring, automated visual tests, or a backup-restore process. I also did not click every external repository and social link during this launch review, so those destinations should be checked periodically.

## Next improvement

My next improvement would be a final accessibility and responsive review across several phone sizes, with particular attention to keyboard navigation, image descriptions, text contrast, and long translated text. I would also review every project README and external link once more before submitting the assignment. After that, I can keep the site current by adding only work I can explain and verify.
