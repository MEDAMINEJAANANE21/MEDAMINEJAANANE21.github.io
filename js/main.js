import { CATEGORIES, EDUCATION, EXPERIENCES, PROFILE, PROJECTS, TEXT } from './content.js';

const LANGUAGES = ['fr', 'en'];
const STORAGE_KEY = 'portfolio-language';

const state = {
  language: readSavedLanguage(),
  search: '',
  category: 'all',
};

function readSavedLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return LANGUAGES.includes(saved) ? saved : 'fr';
  } catch {
    return 'fr';
  }
}

function saveLanguage(language) {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Private browsing can refuse storage: the site still works, it just forgets the choice.
  }
}

function element(tag, attributes = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(attributes).forEach(([name, value]) => {
    if (name === 'text') node.textContent = value;
    else if (name === 'html') node.innerHTML = value;
    else node.setAttribute(name, value);
  });
  children.forEach((child) => node.append(child));
  return node;
}

function tagList(tags) {
  return element('ul', { class: 'tags' }, tags.map((tag) => element('li', { text: tag })));
}

function externalLink(href, text, className) {
  return element('a', { href, class: className, target: '_blank', rel: 'noopener', text });
}

function courseList(courses, t) {
  return element('details', { class: 'courses' }, [
    element('summary', { text: t.courses.replace('{count}', courses.length) }),
    element('ul', {}, courses.map((course) => element('li', { text: course }))),
  ]);
}

function timelineEntry(entry, t) {
  const lang = state.language;
  const summary = element('summary', {}, [
    element('span', { class: 'entry__title', text: entry.title[lang] }),
    element('span', { class: 'entry__meta' }, [
      entry.link
        ? externalLink(entry.link, entry.place, 'entry__place')
        : element('span', { class: 'entry__place', text: entry.place }),
      element('span', { class: 'entry__period', text: entry.period[lang] }),
    ]),
    element('span', { class: 'entry__toggle', 'aria-hidden': 'true' }),
  ]);
  summary.setAttribute('aria-label', `${entry.title[lang]}, ${entry.place}. ${t.showDetails}`);

  const body = element('div', { class: 'entry__body' }, [
    element('ul', { class: 'entry__points' }, entry.points[lang].map((point) => element('li', { text: point }))),
    tagList(entry.tags),
  ]);
  if (entry.courses) body.append(courseList(entry.courses[lang], t));
  return element('details', { class: 'entry', open: '' }, [summary, body]);
}

function projectCard(project, t) {
  const lang = state.language;
  return element('article', { class: 'project' }, [
    element('img', {
      class: 'project__image',
      src: project.image,
      alt: '',
      loading: 'lazy',
      width: '1400',
      height: '875',
    }),
    element('div', { class: 'project__body' }, [
      element('h3', { class: 'project__name', text: project.name }),
      element('p', { class: 'project__description', text: project.description[lang] }),
      tagList(project.tags),
      element('div', { class: 'project__actions' }, [
        externalLink(project.demo, t.viewDemo, 'button button--primary'),
        externalLink(project.code, t.viewCode, 'button'),
      ]),
    ]),
  ]);
}

function matchesFilters(project) {
  const lang = state.language;
  const inCategory = state.category === 'all' || project.category === state.category;
  const haystack = [project.name, project.description[lang], ...project.tags].join(' ').toLowerCase();
  return inCategory && haystack.includes(state.search.trim().toLowerCase());
}

function renderProjects() {
  const t = TEXT[state.language];
  const visible = PROJECTS.filter(matchesFilters);
  document.querySelector('[data-project-list]').replaceChildren(...visible.map((project) => projectCard(project, t)));
  document.querySelector('[data-project-empty]').hidden = visible.length > 0;
}

function renderCategories() {
  const select = document.querySelector('[data-project-category]');
  select.replaceChildren(
    ...CATEGORIES.map(({ id, label }) => element('option', { value: id, text: label[state.language] })),
  );
  select.value = state.category;
}

function renderTimeline() {
  const t = TEXT[state.language];
  document.querySelector('[data-work-block]').hidden = EXPERIENCES.length === 0;
  document.querySelector('[data-experience-list]').replaceChildren(...EXPERIENCES.map((entry) => timelineEntry(entry, t)));
  document.querySelector('[data-education-list]').replaceChildren(...EDUCATION.map((entry) => timelineEntry(entry, t)));
}

function renderAbout() {
  const t = TEXT[state.language];
  document.querySelector('[data-about]').replaceChildren(
    ...t.about.map((paragraph) => element('p', { html: paragraph })),
    element('h3', { text: t.languagesTitle }),
    element('p', { text: t.languages }),
    element('h3', { text: t.certificationsTitle }),
    element('ul', {}, t.certifications.map((item) => element('li', { text: item }))),
  );
  document.querySelector('[data-legal-body]').replaceChildren(
    ...t.legalBody.flatMap(([title, text]) => [element('h3', { text: title }), element('p', { text })]),
  );
}

function applyStaticTexts() {
  const t = TEXT[state.language];
  document.documentElement.lang = state.language;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    node.textContent = t[node.dataset.i18n];
  });
  document.querySelector('[data-project-search]').placeholder = t.searchPlaceholder;

  const toggle = document.querySelector('[data-lang-toggle]');
  toggle.setAttribute('aria-label', t.switchLanguage);
  toggle.querySelectorAll('[data-lang-option]').forEach((option) => {
    option.classList.toggle('is-active', option.dataset.langOption === state.language);
  });
}

function render() {
  applyStaticTexts();
  renderCategories();
  renderTimeline();
  renderProjects();
  renderAbout();
}

function setUpProfileLinks() {
  document.querySelectorAll('[data-github-link]').forEach((link) => Object.assign(link, { href: PROFILE.github, target: '_blank', rel: 'noopener' }));
  document.querySelectorAll('[data-linkedin-link]').forEach((link) => Object.assign(link, { href: PROFILE.linkedin, target: '_blank', rel: 'noopener' }));
  document.querySelector('[data-location]').textContent = PROFILE.location;
  document.querySelector('[data-year]').textContent = new Date().getFullYear();

  if (PROFILE.email) {
    const mail = document.querySelector('[data-email-link]');
    mail.href = `mailto:${PROFILE.email}`;
    mail.textContent = PROFILE.email;
    document.querySelector('[data-email-item]').hidden = false;
    document.querySelector('[data-contact-link]').href = `mailto:${PROFILE.email}`;
  }

  if (PROFILE.cv) {
    document.querySelectorAll('[data-cv-link]').forEach((link) => {
      link.href = PROFILE.cv;
      link.hidden = false;
    });
    document.querySelector('[data-cv-item]').hidden = false;
    document.querySelector('[data-contact-link]').classList.remove('button--primary');
  }
}

function setUpInteractions() {
  document.querySelector('[data-lang-toggle]').addEventListener('click', () => {
    state.language = state.language === 'fr' ? 'en' : 'fr';
    saveLanguage(state.language);
    render();
  });

  document.querySelector('[data-project-search]').addEventListener('input', (event) => {
    state.search = event.target.value;
    renderProjects();
  });

  document.querySelector('[data-project-category]').addEventListener('change', (event) => {
    state.category = event.target.value;
    renderProjects();
  });

  const legal = document.querySelector('[data-legal]');
  document.querySelector('[data-legal-open]').addEventListener('click', () => legal.showModal());
  document.querySelector('[data-legal-close]').addEventListener('click', () => legal.close());
  legal.addEventListener('click', (event) => {
    if (event.target === legal) legal.close();
  });
}

setUpProfileLinks();
setUpInteractions();
render();
