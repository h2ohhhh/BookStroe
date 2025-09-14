
  const toggle = document.getElementById('themeToggle');
  const root = document.documentElement;

  if (localStorage.getItem('theme') === 'dark') {
    root.classList.add('dark');
    toggle.textContent = '☀️';
  }

  toggle.addEventListener('click', () => {
    root.classList.toggle('dark');
    if (root.classList.contains('dark')) {
      toggle.textContent = '☀️'; // إذا الوضع داكن → أظهر شمس
      localStorage.setItem('theme', 'dark');
    } else {
      toggle.textContent = '🌙'; // إذا الوضع فاتح → أظهر قمر
      localStorage.setItem('theme', 'light');
    }
  });




