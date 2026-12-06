# Deployment and launch

The portfolio is live on the user's InfinityFree account. This record captures the public URL, the launch review, and the evidence available in the repository.

## Hosting platforms (all must use HTTPS)

- **Host:** InfinityFree free hosting.
- **Free subdomain:** `freedev.app`.
- **Protocol:** HTTPS.
- **Current upload source:** upload the contents of `src/` to the hosting account's `htdocs` directory, preserving the `assets/` and `readmes/` subdirectories. The initial launch upload used the same files while the directory was named `site/`; it was later renamed to `src/` to match the submission guide.

InfinityFree announced `freedev.app` as one of its free subdomain options. See the [InfinityFree announcement](https://forum.infinityfree.com/t/11-new-free-subdomain-options-now-available/118868).

## Public URL

[https://24b031747.freedev.app/](https://24b031747.freedev.app/)

## Release tag

No Git release tag has been created. The project source is on the `main` branch; the latest launch documentation commit is recorded in Git history.

## Launch date

2026-12-06

## Screenshots

Screenshots were captured from the live site and are included in [`docs/screenshots/`](screenshots/):

- [Home (Russian)](screenshots/launch-home-ru.png)
- [Projects (Russian)](screenshots/launch-projects-ru.png)
- [Interests (Russian)](screenshots/launch-interests-ru.png)

Copies of these launch screenshots and a short evidence index are in [`docs/evidence/`](evidence/). Editable source for the project diagrams is in [`docs/diagrams/`](diagrams/).

## Checks on hosted site

| Check | Result | Evidence |
| --- | --- | --- |
| Home opens over HTTPS and displays the profile and current biography | Passed | Opened the published URL in Chrome; the school, KBTU, and Information Systems copy appeared. |
| Main navigation reaches Projects and Interests | Passed | Opened both published pages from the shared navigation. |
| Project cards open detail views with localized README content | Passed | Opened the spacecraft project detail in Kazakh; the README, repository link, and back link were present. |
| Book covers open separate review pages | Passed | Opened the *One Flew Over the Cuckoo's Nest* review in Kazakh and Russian; the text and return link appeared. |
| Language selector changes content and preserves the current detail page | Passed | Switched the book review between Kazakh and Russian without leaving the review. The Home page was also opened in English and Kazakh. |
| Overall launch behavior | Passed | The user confirmed that the uploaded site works. |

This was a manual browser check, not a complete automated test. Every external GitHub and LinkedIn link was not clicked again as part of this launch check. The previously recorded behavior baseline is in [`09_current_behavior.md`](09_current_behavior.md).

## Hosting limitations

- This is a free shared-hosting account and uses a provider subdomain; availability, quotas, and service behavior are controlled by the provider.
- The site is static and has no backend, database, sign-in, or content-management interface. Updating content requires uploading the changed files.
- No uptime monitoring or backup-restore test is configured.
