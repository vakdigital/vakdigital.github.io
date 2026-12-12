/* Apply a saved preference before the first paint. No network requests. */
(() => {
  try {
    const theme = localStorage.getItem('vak-theme');
    if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
  } catch { /* System theme still works if browser storage is unavailable. */ }
})();
