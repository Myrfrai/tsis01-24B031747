window.pageFiles = { home: "index.html", projects: "projects.html", interests: "interests.html", projectDetail: "projects.html", bookDetail: "interests.html" };
window.pageTitleKeys = { home: "homeTitle", projects: "projectsTitle", interests: "interestsTitle", projectDetail: "projectDetailPageTitle", bookDetail: "bookDetailPageTitle" };
window.projectDetails = {
  spacecraft: { titleKey: "spacecraftTitle", repository: "https://github.com/Myrfrai/spark2022-space-debris-detection" },
  cifar: { titleKey: "cifarTitle", repository: "https://github.com/Myrfrai/cifar-10" },
  insurance: { titleKey: "insuranceTitle", repository: "https://github.com/Myrfrai/medical_insurance_cost" },
  clustering: { titleKey: "clustersTitle", repository: "https://github.com/Myrfrai/credit_card_clustering" },
  movies: { titleKey: "moviesTitle", repository: "https://github.com/Myrfrai/RS_MovieLens100K" }
};
window.bookDetails = {
  cuckoos: { titleKey: "cuckoosTitle", image: "assets/book-cuckoos-nest.png" },
  book1984: { titleKey: "book1984Title", image: "assets/book-1984.png" },
  gatsby: { titleKey: "gatsbyTitle", image: "assets/book-great-gatsby.png" }
};
window.appShell = `
  <div class="layout">
    <aside class="sidebar" aria-label="Навигация" data-i18n-aria="siteNavigation">
      <nav class="main-nav" aria-label="Основная навигация" data-i18n-aria="mainNavigation">
        <a class="nav-link" href="index.html" data-i18n="navHome">Главная</a>
        <a class="nav-link" href="projects.html" data-i18n="navProjects">Проекты</a>
        <a class="nav-link" href="interests.html" data-i18n="navInterests">Интересы</a>
      </nav>
      <label class="language-control">
        <select class="language-select" aria-label="Язык" data-i18n-aria="languageLabel">
          <option value="kk">Қазақша</option>
          <option value="ru">Русский</option>
          <option value="en">English</option>
        </select>
      </label>
      <div class="social-links" aria-label="Контакты" data-i18n-aria="contactLinks">
        <a class="social-link gmail" href="mailto:02.yosma@gmail.com" aria-label="Gmail" title="Gmail">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA4335" d="M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5z"/><path fill="#fff" d="M5.2 7.2v10.6h2.5v-7.1l4.3 3.3 4.3-3.3v7.1h2.5V7.2l-6.8 5.1z"/></svg>
        </a>
        <a class="social-link github" href="https://github.com/Myrfrai" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.91 2.59 3.39 1.82.1-.72.39-1.2.7-1.48-2.47-.28-5.07-1.25-5.07-5.54 0-1.22.44-2.21 1.16-2.99-.12-.28-.5-1.42.11-2.95 0 0 .95-.3 3.08 1.14a10.7 10.7 0 0 1 5.6 0c2.13-1.44 3.08-1.14 3.08-1.14.61 1.53.23 2.67.11 2.95.72.78 1.16 1.77 1.16 2.99 0 4.3-2.6 5.25-5.08 5.53.4.35.75 1.03.75 2.08v3.09c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8"/></svg>
        </a>
        <a class="social-link linkedin" href="https://www.linkedin.com/in/myrfrai/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#0A66C2" d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52z"/><path fill="#fff" d="M5.56 9h2.95v9.48H5.56zm1.48-1.3a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42zm3.32 1.3h2.83v1.3h.04c.39-.74 1.36-1.52 2.8-1.52 2.99 0 3.54 1.96 3.54 4.51v5.19h-2.95v-4.6c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.68h-2.94z"/></svg>
        </a>
      </div>
    </aside>
    <main class="main-content"></main>
    <aside class="right-panel" aria-hidden="true"></aside>
  </div>`;
window.pageMarkup = {
  home: `
    <main class="main-content home-content">
      <section class="profile" aria-labelledby="profile-name">
        <img class="profile-photo" src="assets/profile.jpg" alt="Фото Даулета Ержанулы" data-i18n-alt="profileAlt">
        <p class="student-label" data-i18n="studentLabel">Студент 3-го курса</p>
        <h1 id="profile-name" data-i18n="profileName">Daulet Yerzhanuly</h1>
        <div class="overview">
          <h2 data-i18n="overviewTitle">Обо мне</h2>
          <p><span data-i18n="overviewIntroLead">Меня зовут </span><strong data-i18n="overviewName">Даулет Ержанулы</strong><span data-i18n="overviewIntroMiddle">. Я студент 3-го курса </span><strong data-i18n="overviewUniversity">KBTU</strong><span data-i18n="overviewMajorLead"> по специальности </span><strong data-i18n="overviewMajor">«Информационные системы»</strong><span data-i18n="overviewIntroTail">. Развиваюсь в направлении машинного обучения и анализа данных.</span></p>
          <p><span data-i18n="overviewBackgroundLead">Мой учебный бэкграунд включает курс Data Science в </span><mark class="marker-blue" data-i18n="overviewOutpeer">Outpeer.kz</mark><span data-i18n="overviewBackgroundMiddle"> (26 недель, 6 модулей и 156 часов) и курс «Поколение Python» на </span><mark class="marker-green" data-i18n="overviewStepik">Stepik</mark><span data-i18n="overviewBackgroundTail">.</span></p>
          <p><span data-i18n="overviewProjectsLead">В своих проектах я проходил практический цикл </span><strong data-i18n="overviewMachineLearning">машинного обучения</strong><span data-i18n="overviewProjectsWorkflow">: </span><mark class="marker-yellow" data-i18n="overviewExploring">изучал данные</mark><span data-i18n="overviewProjectsAnd"> и </span><mark class="marker-yellow" data-i18n="overviewPreparingData">подготавливал данные</mark><span data-i18n="overviewProjectsComma">, </span><mark class="marker-yellow" data-i18n="overviewTrainingModels">обучал модели</mark><span data-i18n="overviewProjectsComma">, </span><mark class="marker-yellow" data-i18n="overviewComparingMetrics">сравнивал метрики</mark><span data-i18n="overviewProjectsAndPresenting"> и </span><mark class="marker-red" data-i18n="overviewPresentingResults">представлял результаты</mark><span data-i18n="overviewProjectsTail">. Мой опыт охватывает компьютерное зрение, прогнозирование, кластеризацию и рекомендательные системы. Подробнее — </span><a class="overview-link route-link" href="projects.html" data-page="projects" data-i18n="overviewProjectsLink">мои ML-проекты</a>.</p>
          <p><span data-i18n="overviewCareerLead">Сейчас ищу </span><strong data-i18n="overviewCareerRole">стажировку на позицию ML Engineer</strong><span data-i18n="overviewCareerTail">, где смогу развивать навыки и работать над прикладными задачами.</span></p>
          <p><span data-i18n="overviewInterestsLead">Вне учёбы люблю читать и играть. На странице </span><a class="overview-link route-link" href="interests.html" data-page="interests" data-i18n="overviewInterestsLink">интересов</a><span data-i18n="overviewInterestsMiddle"> собрал любимые книги и игры. В разделе </span><a class="overview-link route-link" href="interests.html#courses" data-page="interests" data-section="courses" data-i18n="overviewCoursesLink">пройденных курсов</a><span data-i18n="overviewInterestsTail"> размещены мои сертификаты.</span></p>
        </div>
      </section>
    </main>`,
  projects: `
    <main class="main-content projects-content">
      <header class="page-heading"><h1 data-i18n="projectsHeading">Проекты</h1></header>
      <section class="project-list" aria-label="Проекты">
        <a class="project-row project-card-link" href="projects.html?project=spacecraft" data-project-slug="spacecraft"><div class="project-image"><img src="assets/spacecraft-detection.png" alt="Результат обнаружения космического объекта" data-i18n-alt="spacecraftAlt"></div><div class="project-copy"><h2 data-i18n="spacecraftTitle">Обнаружение космических объектов</h2><p data-i18n="spacecraftText">Модель YOLOv8 для обнаружения космических аппаратов на изображениях набора SPARK 2022.</p><span class="project-link" data-i18n="projectDetailsCta">Подробности проекта →</span></div></a>
        <a class="project-row project-card-link" href="projects.html?project=cifar" data-project-slug="cifar"><div class="project-image"><img src="assets/cifar10-classifier.png" alt="Классификация изображения лошади моделью CIFAR-10" data-i18n-alt="cifarAlt"></div><div class="project-copy"><h2 data-i18n="cifarTitle">Классификатор CIFAR-10</h2><p data-i18n="cifarText">Свёрточная нейронная сеть классифицирует изображения CIFAR-10; для демонстрации используется приложение Streamlit.</p><span class="project-link" data-i18n="projectDetailsCta">Подробности проекта →</span></div></a>
        <a class="project-row project-card-link" href="projects.html?project=insurance" data-project-slug="insurance"><div class="project-image"><img src="assets/insurance-costs.png" alt="Распределение расходов на медицинское страхование" data-i18n-alt="insuranceAlt"></div><div class="project-copy"><h2 data-i18n="insuranceTitle">Прогноз стоимости медицинского страхования</h2><p data-i18n="insuranceText">Сравнение моделей регрессии для оценки расходов на медицинское страхование.</p><span class="project-link" data-i18n="projectDetailsCta">Подробности проекта →</span></div></a>
        <a class="project-row project-card-link" href="projects.html?project=clustering" data-project-slug="clustering"><div class="project-image"><img src="assets/customer-clusters.png" alt="Кластеры клиентов в пространстве PCA" data-i18n-alt="clustersAlt"></div><div class="project-copy"><h2 data-i18n="clustersTitle">Кластеризация клиентов</h2><p data-i18n="clustersText">Группировка клиентов кредитных карт методом K-Means с предварительной обработкой данных и анализом PCA.</p><span class="project-link" data-i18n="projectDetailsCta">Подробности проекта →</span></div></a>
        <a class="project-row project-card-link" href="projects.html?project=movies" data-project-slug="movies"><div class="project-image"><img src="assets/movielens-recommendations.png" alt="Топ фильмов по количеству оценок" data-i18n-alt="moviesAlt"></div><div class="project-copy"><h2 data-i18n="moviesTitle">Система рекомендаций фильмов</h2><p data-i18n="moviesText">Рекомендации на основе популярности, содержания фильмов и совместной фильтрации на данных MovieLens 100K.</p><span class="project-link" data-i18n="projectDetailsCta">Подробности проекта →</span></div></a>
      </section>
    </main>`,
  projectDetail: `
    <main class="main-content project-detail-content">
      <a class="back-to-projects route-link" href="projects.html" data-page="projects" data-i18n="backToProjects">← Назад к проектам</a>
      <header class="page-heading project-detail-heading"><h1 data-project-title>Подробности проекта</h1></header>
      <a class="project-detail-repository project-link" href="#" target="_blank" rel="noopener noreferrer" data-i18n="viewRepository">Открыть проект на GitHub</a>
      <h2 class="readme-heading" data-i18n="projectReadmeTitle">Описание из README</h2>
      <article class="readme-content" id="project-readme"></article>
    </main>`,
  bookDetail: `
    <main class="main-content project-detail-content book-detail-content">
      <a class="back-to-projects route-link" href="interests.html" data-page="interests" data-i18n="bookBackToInterests">← Назад к интересам</a>
      <header class="page-heading project-detail-heading"><h1 data-book-title></h1></header>
      <article class="readme-content book-review-content" id="book-review"></article>
    </main>`,
  interests: `
    <main class="main-content interests-content">
      <header class="page-heading"><h1 data-i18n="interestsHeading">Интересы</h1></header>
      <div class="interest-sections">
        <section class="interest-section" id="reading" aria-labelledby="reading-heading">
          <h2 id="reading-heading" data-i18n="readingHeading">Прочитанные книги</h2>
          <div class="interest-gallery books-gallery">
            <a class="interest-item book-card-link" href="interests.html?book=cuckoos" data-book-slug="cuckoos"><img src="assets/book-cuckoos-nest.png" alt="Обложка книги One Flew Over the Cuckoo's Nest" data-i18n-alt="cuckoosAlt"><span class="book-caption" data-i18n="cuckoosTitle">One Flew Over the Cuckoo's Nest</span></a>
            <a class="interest-item book-card-link" href="interests.html?book=book1984" data-book-slug="book1984"><img src="assets/book-1984.png" alt="Обложка книги 1984" data-i18n-alt="book1984Alt"><span class="book-caption" data-i18n="book1984Title">1984</span></a>
            <a class="interest-item book-card-link" href="interests.html?book=gatsby" data-book-slug="gatsby"><img src="assets/book-great-gatsby.png" alt="Обложка книги The Great Gatsby" data-i18n-alt="gatsbyAlt"><span class="book-caption" data-i18n="gatsbyTitle">The Great Gatsby</span></a>
          </div>
        </section>
        <section class="interest-section" id="gaming" aria-labelledby="gaming-heading">
          <h2 id="gaming-heading" data-i18n="gamingHeading">Гейминг</h2>
          <div class="interest-gallery games-gallery">
            <figure class="interest-item"><img src="assets/game-deadlock.png" alt="Обложка игры Deadlock" data-i18n-alt="deadlockAlt"><figcaption>Deadlock</figcaption></figure>
            <figure class="interest-item"><img src="assets/game-binding-of-isaac.png" alt="Обложка игры The Binding of Isaac: Repentance" data-i18n-alt="isaacAlt"><figcaption>The Binding of Isaac: Repentance</figcaption></figure>
            <figure class="interest-item"><img src="assets/game-barotrauma.png" alt="Обложка игры Barotrauma" data-i18n-alt="barotraumaAlt"><figcaption>Barotrauma</figcaption></figure>
          </div>
        </section>
        <section class="interest-section" id="courses" aria-labelledby="courses-heading">
          <h2 id="courses-heading" data-i18n="coursesHeading">Пройденные курсы</h2>
          <div class="course-list">
            <article class="course-card">
              <a class="course-image" href="assets/certificate-data-science.png" target="_blank" rel="noopener noreferrer"><img src="assets/certificate-data-science.png" alt="Сертификат о прохождении курса Data Science от Outpeer.kz" data-i18n-alt="dataScienceCertificateAlt"></a>
              <div class="course-copy"><h3 data-i18n="dataScienceCourseTitle">Data Science</h3><p data-i18n="dataScienceCourseText">Курс Outpeer.kz: 26 недель, 6 модулей и 156 часов. Завершён в декабре 2025 года.</p></div>
            </article>
            <article class="course-card">
              <a class="course-image" href="assets/certificate-python-generation.jpg" target="_blank" rel="noopener noreferrer"><img src="assets/certificate-python-generation.jpg" alt="Сертификат Stepik с отличием за курс «Поколение Python: курс для начинающих»" data-i18n-alt="pythonCertificateAlt"></a>
              <div class="course-copy"><h3 data-i18n="pythonCourseTitle">«Поколение Python»: курс для начинающих</h3><p data-i18n="pythonCourseText">Stepik.org · сертификат с отличием · результат 78% · 5 августа 2021 года.</p></div>
            </article>
            <article class="course-card">
              <a class="course-image" href="assets/certificate-media-literacy.png" target="_blank" rel="noopener noreferrer"><img src="assets/certificate-media-literacy.png" alt="Сертификат участника презентации по медиаграмотности в KBTU" data-i18n-alt="mediaLiteracyCertificateAlt"></a>
              <div class="course-copy"><h3 data-i18n="mediaLiteracyCourseTitle">Медиаграмотность и дезинформация в сети</h3><p data-i18n="mediaLiteracyCourseText">Участие в презентации в KBTU как итоговом проекте тренинга Navigating Online Media and Disinformation от American Councils.</p></div>
            </article>
          </div>
        </section>
      </div>
    </main>`
};
