const root = document.documentElement;
const language = document.querySelector('#language');
const theme = document.querySelector('#theme');
const header = document.querySelector('header');
const languageKey = 'portfolio-language';
const themeKey = 'portfolio-theme';
function preference(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch { return null; }
}
function updateControls() {
  const english = root.lang === 'en';
  const dark = root.dataset.theme === 'dark';
  language.textContent = english ? 'ES' : 'EN';
  language.setAttribute('aria-label', english ? 'Cambiar a español' : 'Switch to English');
  theme.setAttribute('aria-label', english ? 'Dark mode' : 'Modo oscuro');
  theme.setAttribute('aria-pressed', String(dark));
}
root.lang = preference(languageKey) === 'en' ? 'en' : 'es';
const savedTheme = preference(themeKey);
root.dataset.theme = ['light', 'dark'].includes(savedTheme) ? savedTheme :
  (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
updateControls();
language.hidden = false;
theme.hidden = false;
language.addEventListener('click', () => {
  root.lang = root.lang === 'en' ? 'es' : 'en';
  preference(languageKey, root.lang);
  updateControls();
});
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  preference(themeKey, root.dataset.theme);
  updateControls();
});
new ResizeObserver(() => {
  root.style.setProperty('--header-offset', (header.offsetHeight + 12) + 'px');
}).observe(header);
