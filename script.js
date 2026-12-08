(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  const themeIcon = document.querySelector('.theme-icon');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');

  let savedTheme;
  try { savedTheme = localStorage.getItem('deraina-theme'); } catch (_) { savedTheme = null; }
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;

  function applyTheme(theme) {
    const dark = theme === 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    themeIcon.textContent = dark ? '☀' : '☾';
    themeButton.setAttribute('aria-label', dark ? 'Activer le mode clair' : 'Activer le mode sombre');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#1e2731' : '#f5f6f7');
  }

  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
  themeButton.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('deraina-theme', next); } catch (_) { /* Le thème reste actif pour cette visite. */ }
  });

  document.querySelector('#year').textContent = new Date().getFullYear();
})();
