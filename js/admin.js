/**
 * EduLearn Admin Panel Logic
 * Manages Courses, User Roles, and Certificate Audits (localStorage + Backend ready).
 */
document.addEventListener('DOMContentLoaded', () => {
  const customCourses = JSON.parse(localStorage.getItem('edulearnCustomCourses') || '{}');
  const catalog = { ...(window.EDULEARN_COURSES || {}), ...customCourses };

  const certs = JSON.parse(localStorage.getItem('userCertificates') || '[]');
  const enrolled = JSON.parse(localStorage.getItem('enrolledCourses') || '[]');

  // KPI Cards
  document.getElementById('admin-total-courses').textContent = Object.keys(catalog).length;
  document.getElementById('admin-total-certs').textContent = certs.length;
  document.getElementById('admin-total-enrolled').textContent = enrolled.length;

  // Render Courses Table
  const courseBody = document.getElementById('admin-courses-body');
  function renderCourses() {
    const merged = { ...(window.EDULEARN_COURSES || {}), ...JSON.parse(localStorage.getItem('edulearnCustomCourses') || '{}') };
    document.getElementById('admin-total-courses').textContent = Object.keys(merged).length;
    courseBody.innerHTML = '';

    Object.values(merged).forEach((c) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><code>${c.id}</code></td>
        <td><strong>${c.title}</strong></td>
        <td>${c.category}</td>
        <td><span class="pill">${c.level}</span></td>
        <td>${(c.lessons || []).length} lessons</td>
        <td><a href="course-detail.html?course=${c.id}" class="btn small">Open</a></td>
      `;
      courseBody.appendChild(tr);
    });
  }
  renderCourses();

  // Add New Course Form
  document.getElementById('add-course-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('new-course-title').value.trim();
    const category = document.getElementById('new-course-category').value;
    const level = document.getElementById('new-course-level').value;
    const duration = document.getElementById('new-course-duration').value.trim() || '2h 00m';
    const summary = document.getElementById('new-course-summary').value.trim();

    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const saved = JSON.parse(localStorage.getItem('edulearnCustomCourses') || '{}');
    saved[id] = {
      id,
      title,
      category,
      level,
      duration,
      instructor: localStorage.getItem('studentName') || 'Tanishq Agrawal',
      summary,
      image: 'https://jessup.edu/wp-content/uploads/2024/01/Is-Web-Development-Oversaturated.jpg',
      lessons: [
        { title: `${title} - Getting Started`, video: 'https://www.youtube.com/embed/pQN-pnXPaVg', duration: '6:00' }
      ]
    };
    localStorage.setItem('edulearnCustomCourses', JSON.stringify(saved));
    e.target.reset();
    renderCourses();
    if (window.showToast) window.showToast(`Course "${title}" added!`, 'success');
  });

  // Render Users Table
  const defaultUsers = [
    { name: localStorage.getItem('studentName') || 'Tanishq Agrawal', email: localStorage.getItem('studentEmail') || 'admin@edulearn.dev', role: 'Admin' },
    { name: 'Aarav Sharma', email: 'aarav@example.com', role: 'Instructor' },
    { name: 'Priya Verma', email: 'priya@example.com', role: 'Student' }
  ];
  const users = JSON.parse(localStorage.getItem('edulearnUsers') || 'null') || defaultUsers;
  const usersBody = document.getElementById('admin-users-body');

  function renderUsers() {
    usersBody.innerHTML = '';
    users.forEach((u, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${u.name}</strong></td>
        <td>${u.email}</td>
        <td>
          <select data-idx="${idx}" class="role-select">
            <option value="Student" ${u.role === 'Student' ? 'selected' : ''}>Student</option>
            <option value="Instructor" ${u.role === 'Instructor' ? 'selected' : ''}>Instructor</option>
            <option value="Admin" ${u.role === 'Admin' ? 'selected' : ''}>Admin</option>
          </select>
        </td>
      `;
      usersBody.appendChild(tr);
    });

    usersBody.querySelectorAll('.role-select').forEach((sel) => {
      sel.addEventListener('change', (e) => {
        const i = parseInt(e.target.dataset.idx, 10);
        users[i].role = e.target.value;
        localStorage.setItem('edulearnUsers', JSON.stringify(users));
        if (window.showToast) window.showToast(`Updated ${users[i].name} to ${users[i].role}`, 'info');
      });
    });
  }
  renderUsers();

  // Render Certificate Audit Table
  const certsBody = document.getElementById('admin-certs-body');
  function renderCerts() {
    const list = JSON.parse(localStorage.getItem('userCertificates') || '[]');
    document.getElementById('admin-total-certs').textContent = list.length;
    certsBody.innerHTML = '';
    if (list.length === 0) {
      certsBody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:var(--text-muted);">No certificates issued yet.</td></tr>';
      return;
    }
    list.forEach((c, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><code>${c.id || 'N/A'}</code></td>
        <td>${c.student}</td>
        <td>${c.course}</td>
        <td>${c.date}</td>
        <td><button class="btn small" data-revoke="${idx}" style="background:#ef4444;color:#fff;border:none;cursor:pointer;">Revoke</button></td>
      `;
      certsBody.appendChild(tr);
    });
    certsBody.querySelectorAll('[data-revoke]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const i = parseInt(e.target.dataset.revoke, 10);
        list.splice(i, 1);
        localStorage.setItem('userCertificates', JSON.stringify(list));
        renderCerts();
        if (window.showToast) window.showToast('Certificate revoked', 'info');
      });
    });
  }
  renderCerts();
});
