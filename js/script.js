// Apply saved theme across all pages
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark-mode');
}

// Inject Favicon & Brand Logo across all pages
if (!document.querySelector('link[rel="icon"]')) {
  const favicon = document.createElement('link');
  favicon.rel = 'icon';
  favicon.type = 'image/svg+xml';
  favicon.href = 'assets/logo.svg';
  document.head.appendChild(favicon);
}

document.addEventListener('DOMContentLoaded', () => {
  const logoEl = document.querySelector('.header .logo');
  if (logoEl && !logoEl.querySelector('.logo-icon')) {
    const isAdmin = logoEl.textContent.toLowerCase().includes('admin');
    logoEl.innerHTML = `
      <img src="assets/logo.svg" alt="EduLearn Logo" class="logo-icon">
      <span>Edu<span class="logo-accent">Learn</span>${isAdmin ? ' <small style="font-size:0.75rem;opacity:0.85;">Admin</small>' : ''}</span>
    `;
    logoEl.addEventListener('click', () => {
      window.location.href = 'index.html';
    });
  }
});

// Global Toast Notification Helper
window.showToast = function (message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
};

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
}

// Header Auth State + Global Theme Toggle + AI Tutor Widget
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('nav-menu');
  if (nav && !document.getElementById('header-theme-toggle')) {
    const themeBtn = document.createElement('button');
    themeBtn.id = 'header-theme-toggle';
    themeBtn.className = 'theme-toggle-btn';
    themeBtn.type = 'button';
    themeBtn.title = 'Toggle Dark/Light Mode';
    themeBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
    themeBtn.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark-mode');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      themeBtn.textContent = isDark ? '☀️' : '🌙';
    });
    nav.appendChild(themeBtn);
  }

  // Inject AI Tutor Floating Assistant
  if (!document.getElementById('ai-tutor-btn')) {
    const tutorBtn = document.createElement('button');
    tutorBtn.id = 'ai-tutor-btn';
    tutorBtn.type = 'button';
    tutorBtn.textContent = '✨ AI Tutor';

    const panel = document.createElement('div');
    panel.id = 'ai-tutor-panel';
    panel.innerHTML = `
      <div class="tutor-header">
        <span>✨ EduLearn AI Tutor</span>
        <button type="button" id="close-tutor" style="background:none;border:none;color:#fff;font-size:1.1rem;cursor:pointer;">✕</button>
      </div>
      <div class="tutor-messages" id="tutor-messages">
        <div class="tutor-msg bot">Hi! Ask me about any course, study plan, or concept you're learning today.</div>
      </div>
      <form class="tutor-input-row" id="tutor-form">
        <input type="text" id="tutor-input" placeholder="Ask a doubt..." required />
        <button type="submit">Send</button>
      </form>
    `;

    document.body.appendChild(tutorBtn);
    document.body.appendChild(panel);

    tutorBtn.addEventListener('click', () => panel.classList.toggle('open'));
    panel.querySelector('#close-tutor').addEventListener('click', () => panel.classList.remove('open'));

    panel.querySelector('#tutor-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = panel.querySelector('#tutor-input');
      const messages = panel.querySelector('#tutor-messages');
      const q = input.value.trim();
      if (!q) return;

      const userMsg = document.createElement('div');
      userMsg.className = 'tutor-msg user';
      userMsg.textContent = q;
      messages.appendChild(userMsg);
      input.value = '';

      let reply = "Great question! Check the course playlist lessons and use the Personal Notes box below the video to summarize key steps.";
      const catalog = Object.values(window.EDULEARN_COURSES || {});
      const matched = catalog.find((c) => q.toLowerCase().includes(c.title.toLowerCase()) || q.toLowerCase().includes(c.id));
      if (matched) {
        reply = `${matched.title} (${matched.level}, ${matched.duration}) covers: ${matched.summary} It has ${matched.lessons.length} lessons.`;
      } else if (q.toLowerCase().includes('certificate')) {
        reply = 'Complete 100% of lessons in any course to unlock your PDF certificate and unique verification ID!';
      }

      const botMsg = document.createElement('div');
      botMsg.className = 'tutor-msg bot';
      botMsg.textContent = reply;
      messages.appendChild(botMsg);
      messages.scrollTop = messages.scrollHeight;
    });
  }

  const logoutBtn = document.getElementById('logout-btn');
  const loginBtn = document.querySelector('.login-btn');
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  if (logoutBtn) {
    if (!isLoggedIn) {
      logoutBtn.textContent = 'Login';
      logoutBtn.href = 'login.html';
    } else {
      logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (window.EduLearnAPI) {
          window.EduLearnAPI.auth.logout();
        } else {
          localStorage.removeItem('isLoggedIn');
          localStorage.removeItem('authToken');
        }
        window.showToast('Logged out successfully', 'success');
        setTimeout(() => {
          window.location.href = 'login.html';
        }, 700);
      });
    }
  } else if (loginBtn && isLoggedIn && loginBtn.getAttribute('href') === 'login.html') {
    loginBtn.textContent = 'Dashboard';
    loginBtn.href = 'dashboard.html';
  }
});

// Fade-in animation on scroll
const faders = document.querySelectorAll('.fade-in');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  faders.forEach((fader) => observer.observe(fader));
} else {
  faders.forEach((fader) => fader.classList.add('visible'));
}

// Live Course Search Filtering
const searchInputs = document.querySelectorAll('.search-bar');
searchInputs.forEach((input) => {
  input.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();
    const grid = document.querySelector('.course-grid');
    if (!grid) return;

    const cards = grid.querySelectorAll('.course-card');
    let visibleCount = 0;

    cards.forEach((card) => {
      const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
      const desc = card.querySelector('p')?.textContent.toLowerCase() || '';
      const matches = title.includes(query) || desc.includes(query);
      card.style.display = matches ? '' : 'none';
      if (matches) visibleCount += 1;
    });

    let emptyMsg = grid.querySelector('.no-results');
    if (visibleCount === 0 && query.length > 0) {
      if (!emptyMsg) {
        emptyMsg = document.createElement('p');
        emptyMsg.className = 'no-results';
        emptyMsg.textContent = `No courses found matching "${e.target.value.trim()}".`;
        grid.appendChild(emptyMsg);
      } else {
        emptyMsg.textContent = `No courses found matching "${e.target.value.trim()}".`;
      }
    } else if (emptyMsg) {
      emptyMsg.remove();
    }
  });
});
