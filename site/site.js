const translations = window.translations;
const pageFiles = window.pageFiles;
const pageTitleKeys = window.pageTitleKeys;
const projectDetails = window.projectDetails;
const bookDetails = window.bookDetails;
const pageMarkup = window.pageMarkup;

let currentPage = "home";
let currentLanguage = "ru";
let pageKey = "homeTitle";
let currentProjectSlug = null;
let currentBookSlug = null;
document.querySelector("#app").innerHTML = window.appShell;
const languageSelects = document.querySelectorAll(".language-select");

function projectSlugFromLocation() {
  const querySlug = new URLSearchParams(location.search).get("project");
  const hashSlug = new URLSearchParams(location.hash.slice(1)).get("project");
  const slug = querySlug || hashSlug || history.state?.project;
  return Object.hasOwn(projectDetails, slug) ? slug : null;
}

function bookSlugFromLocation() {
  const querySlug = new URLSearchParams(location.search).get("book");
  const hashSlug = new URLSearchParams(location.hash.slice(1)).get("book");
  const slug = querySlug || hashSlug || history.state?.book;
  return Object.hasOwn(bookDetails, slug) ? slug : null;
}

function setLanguage(language) {
  const selected = translations[language] ? language : "ru";
  const dictionary = translations[selected];
  currentLanguage = selected;
  document.documentElement.lang = selected;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = dictionary[element.dataset.i18n];
    if (value) element.textContent = value;
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const value = dictionary[element.dataset.i18nAlt];
    if (value) element.alt = value;
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const value = dictionary[element.dataset.i18nAria];
    if (value) element.setAttribute("aria-label", value);
  });

  if (pageKey && dictionary[pageKey]) document.title = dictionary[pageKey];
  if (currentPage === "projectDetail") {
    const details = projectDetails[currentProjectSlug];
    const title = details && dictionary[details.titleKey];
    const heading = document.querySelector("[data-project-title]");
    const repository = document.querySelector(".project-detail-repository");
    if (title && heading) {
      heading.textContent = title;
      document.title = `${title} — ${dictionary.projectsHeading}`;
    }
    if (details && repository) repository.href = details.repository;
  }
  if (currentPage === "bookDetail") {
    const details = bookDetails[currentBookSlug];
    const title = details && dictionary[details.titleKey];
    const heading = document.querySelector("[data-book-title]");
    if (title && heading) {
      heading.textContent = title;
      document.title = `${title} — ${dictionary.bookDetailPageTitle}`;
    }
  }
  const bookReview = document.querySelector("#book-review");
  if (bookReview && bookDetails[currentBookSlug]) {
    bookReview.innerHTML = window.bookReviews?.[selected]?.[currentBookSlug] || dictionary.projectNotFound;
  }
  const readme = document.querySelector("#project-readme");
  const readmeDetails = projectDetails[currentProjectSlug];
  if (readme && readmeDetails) {
    readme.innerHTML = window.projectReadmesLocalized?.[selected]?.[currentProjectSlug]
      || window.projectReadmes?.[currentProjectSlug]
      || dictionary.projectNotFound;
  }
  const description = document.querySelector("meta[name='description'][data-meta-key]");
  if (description && dictionary[description.dataset.metaKey]) {
    description.content = dictionary[description.dataset.metaKey];
  }
  languageSelects.forEach((select) => { select.value = selected; });
  try { localStorage.setItem("portfolio-language", selected); } catch {}
}

function pageFromPath(pathname) {
  const filename = pathname.split("/").pop().toLowerCase();
  if (filename === pageFiles.projects) return "projects";
  if (filename === pageFiles.interests) return "interests";
  return "home";
}

function pageFromLocation() {
  if (bookSlugFromLocation()) return "bookDetail";
  if (projectSlugFromLocation()) return "projectDetail";
  const hashPage = location.hash.slice(1);
  if (pageMarkup[hashPage]) return hashPage;
  if (pageMarkup[history.state?.page]) return history.state.page;
  return pageFromPath(location.pathname);
}

function updateActiveNavigation(page) {
  const activePage = page === "projectDetail" ? "projects" : page === "bookDetail" ? "interests" : page;
  document.querySelectorAll(".main-nav a").forEach((link) => {
    const active = pageFromPath(new URL(link.href, location.href).pathname) === activePage;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function renderPageContent(page, projectSlug = null, bookSlug = null) {
  const template = document.createElement("template");
  template.innerHTML = pageMarkup[page].trim();
  const nextMain = template.content.firstElementChild;
  const currentMain = document.querySelector(".main-content");
  if (!nextMain || !currentMain) return;

  currentMain.replaceWith(nextMain);
  currentPage = page;
  currentProjectSlug = page === "projectDetail" ? projectSlug || projectSlugFromLocation() : null;
  currentBookSlug = page === "bookDetail" ? bookSlug || bookSlugFromLocation() : null;
  pageKey = pageTitleKeys[page];
  const description = document.querySelector("meta[name='description'][data-meta-key]");
  if (description) description.dataset.metaKey = page === "projectDetail" ? "projectDetailDescription" : `${page}Description`;
  if (page === "projectDetail") {
    const readme = nextMain.querySelector("#project-readme");
    const details = projectDetails[currentProjectSlug];
    const repository = nextMain.querySelector(".project-detail-repository");
    if (details && readme && window.projectReadmes?.[currentProjectSlug]) {
      readme.innerHTML = window.projectReadmes[currentProjectSlug];
      repository.href = details.repository;
    } else if (readme) {
      readme.textContent = translations[currentLanguage].projectNotFound;
    }
  }
  if (page === "bookDetail") {
    const details = bookDetails[currentBookSlug];
    const heading = nextMain.querySelector("[data-book-title]");
    if (details && heading) heading.textContent = translations[currentLanguage][details.titleKey];
  }
  updateActiveNavigation(page);
}

function navigateTo(page, updateHistory = true, projectSlug = null, bookSlug = null) {
  const nextProjectSlug = page === "projectDetail" ? projectSlug || projectSlugFromLocation() : null;
  const nextBookSlug = page === "bookDetail" ? bookSlug || bookSlugFromLocation() : null;
  if (!pageMarkup[page] || (page === currentPage && (page === "projectDetail" ? nextProjectSlug === currentProjectSlug : page !== "bookDetail" || nextBookSlug === currentBookSlug))) return Promise.resolve();
  if (updateHistory) {
    const destination = location.protocol === "file:"
      ? page === "projectDetail" ? `#project=${encodeURIComponent(nextProjectSlug)}` : page === "bookDetail" ? `#book=${encodeURIComponent(nextBookSlug)}` : `#${page}`
      : page === "projectDetail" ? `${new URL(pageFiles.projects, location.href).pathname}?project=${encodeURIComponent(nextProjectSlug)}` : page === "bookDetail" ? `${new URL(pageFiles.bookDetail, location.href).pathname}?book=${encodeURIComponent(nextBookSlug)}` : new URL(pageFiles[page], location.href).pathname;
    history.pushState({ page, project: nextProjectSlug, book: nextBookSlug }, "", destination);
  }

  const update = () => {
    renderPageContent(page, nextProjectSlug, nextBookSlug);
    setLanguage(currentLanguage);
    window.scrollTo(0, 0);
  };

  if (document.startViewTransition) return document.startViewTransition(update).finished;
  update();
  return Promise.resolve();
}

document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const bookCard = event.target.closest(".book-card-link");
  if (bookCard) {
    event.preventDefault();
    navigateTo("bookDetail", true, null, bookCard.dataset.bookSlug);
    return;
  }
  const projectCard = event.target.closest(".project-card-link");
  if (projectCard) {
    event.preventDefault();
    navigateTo("projectDetail", true, projectCard.dataset.projectSlug);
    return;
  }
  const link = event.target.closest(".main-nav a, .route-link");
  if (!link) return;
  const page = pageFromPath(new URL(link.href, location.href).pathname);
  if (!pageMarkup[page]) return;
  event.preventDefault();
  const section = link.dataset.section;
  navigateTo(page).then(() => {
    if (section) document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

window.addEventListener("popstate", () => {
  const page = pageFromLocation();
  const projectSlug = projectSlugFromLocation();
  const bookSlug = bookSlugFromLocation();
  if (page !== currentPage || (page === "projectDetail" && projectSlug !== currentProjectSlug) || (page === "bookDetail" && bookSlug !== currentBookSlug)) navigateTo(page, false, projectSlug, bookSlug);
});

let savedLanguage = "ru";
try { savedLanguage = localStorage.getItem("portfolio-language") || "ru"; } catch {}
currentProjectSlug = projectSlugFromLocation();
currentBookSlug = bookSlugFromLocation();
currentPage = pageFromLocation();
pageKey = pageTitleKeys[currentPage];
renderPageContent(currentPage, currentProjectSlug, currentBookSlug);
try {
  setLanguage(savedLanguage);
} finally {
  document.documentElement.classList.remove("i18n-pending", "route-pending");
}
updateActiveNavigation(currentPage);
languageSelects.forEach((select) => {
  select.addEventListener("change", (event) => setLanguage(event.target.value));
});
