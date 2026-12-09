(() => {
  let preference = 'light';
  try {
    preference = window.localStorage.getItem('unspot.web.theme.v1') ?? 'system';
  } catch { /* Device storage may be unavailable. */ }

  let dark = preference === 'dark';
  if (preference === 'system') {
    try { dark = window.matchMedia('(prefers-color-scheme: dark)').matches; }
    catch { /* Keep light when the system preference cannot be read. */ }
  }
  const root = document.documentElement;
  const theme = dark ? 'dark' : 'light';
  root.setAttribute('data-theme', theme);
  root.style.colorScheme = theme;
  root.style.setProperty('--un-local-page-background', dark ? 'var(--un-background-primary, #282a32)' : '#fff');
})();
