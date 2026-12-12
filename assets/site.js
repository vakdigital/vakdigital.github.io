(() => {
  const button = document.querySelector('.theme-toggle');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => document.documentElement.dataset.theme
    ? document.documentElement.dataset.theme === 'dark' : systemTheme.matches;
  const updateLabel = () => button.setAttribute('aria-label', `Switch to ${isDark() ? 'light' : 'dark'} theme`);
  if (button) {
    button.hidden = false;
    updateLabel();
    button.addEventListener('click', () => {
      const theme = isDark() ? 'light' : 'dark';
      document.documentElement.dataset.theme = theme;
      try { localStorage.setItem('vak-theme', theme); } catch { /* Keep the choice for this page. */ }
      updateLabel();
    });
    systemTheme.addEventListener('change', updateLabel);
  }
  const config = window.VAK_PUBLIC;
  if (!config) return;
  // Preserve the message subject and body of support links.
  document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    const query = link.getAttribute('href').split('?')[1];
    link.href = `mailto:${config.supportEmail}${query ? `?${query}` : ''}`;
    if (link.hasAttribute('data-contact') && link.textContent.includes('@')) link.textContent = config.supportEmail;
  });
  document.querySelectorAll('[data-site-url]').forEach(link => {
    link.href = config.siteUrl;
    link.textContent = config.siteUrl.replace(/^https?:\/\//, '');
  });
})();
