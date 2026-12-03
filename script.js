document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Theme Switcher with localStorage persistence
  const root = document.documentElement;
  const themeButtons = document.querySelectorAll('.theme-btn');
  const savedTheme = localStorage.getItem('portfolio-theme') || 'obsidian';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    themeButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-theme') === theme);
    });
  }

  applyTheme(savedTheme);

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const theme = btn.getAttribute('data-theme');
      if (theme) applyTheme(theme);
    });
  });

  // Toast & Copy Email
  const toastEl = document.getElementById('toast');
  let toastTimer;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  async function copyEmail() {
    const email = 'chachushazin516@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      showToast('Copied: ' + email);
    } catch {
      showToast(email);
    }
  }

  ['copyEmailTop', 'copyEmailBtn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', copyEmail);
  });
});
