// Portfolio JS: Splash Screen, Dark/Light Mode Toggle

document.addEventListener('DOMContentLoaded', function() {
  
  // Splash Screen - auto-fade after 3 seconds
  const splash = document.getElementById('splash');
  if (splash) {
    setTimeout(() => {
      splash.classList.add('fade-out');
      setTimeout(() => splash.remove(), 800);
    }, 3000);
  }
  
  // Dark/Light Mode Toggle
  const toggleBtn = document.getElementById('themeToggle');
  const html = document.documentElement;
  
  // Check for saved theme or system preference
  const savedTheme = localStorage.getItem('theme') || 
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  
  html.setAttribute('data-theme', savedTheme);
  updateToggleButton(savedTheme);
  
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const currentTheme = html.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateToggleButton(newTheme);
    });
  }
  
  function updateToggleButton(theme) {
    if (toggleBtn) {
      toggleBtn.textContent = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
    }
  }
  
  // Active navigation link highlighting
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');
  
  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.style.color = 'var(--accent-primary)';
      link.style.fontWeight = 'bold';
    }
  });
  
});
