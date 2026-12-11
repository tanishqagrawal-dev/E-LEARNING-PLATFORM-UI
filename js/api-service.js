/**
 * EduLearn API Service Layer
 * --------------------------------------------------------------
 * Provides an async, backend-ready interface for Auth, Courses,
 * Progress, Profile, and Certificates.
 *
 * When USE_BACKEND is false, all calls transparently use LocalStorage.
 * When USE_BACKEND is true, calls route to API_BASE_URL via fetch().
 */
window.EduLearnAPI = (() => {
  const CONFIG = {
    USE_BACKEND: false,
    API_BASE_URL: 'http://localhost:5000/api'
  };

  async function request(endpoint, options = {}) {
    const token = localStorage.getItem('authToken');
    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    };

    const res = await fetch(`${CONFIG.API_BASE_URL}${endpoint}`, {
      ...options,
      headers
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.message || `API Error (${res.status})`);
    }
    return data;
  }

  return {
    config: CONFIG,

    auth: {
      async login({ email, password }) {
        if (CONFIG.USE_BACKEND) {
          const data = await request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
          });
          localStorage.setItem('authToken', data.token);
          localStorage.setItem('isLoggedIn', 'true');
          if (data.user?.name) localStorage.setItem('studentName', data.user.name);
          if (data.user?.email) localStorage.setItem('studentEmail', data.user.email);
          return data;
        }
        // LocalStorage fallback
        const storedEmail = localStorage.getItem('studentEmail');
        const fallbackName = email.split('@')[0];
        localStorage.setItem('isLoggedIn', 'true');
        if (!storedEmail) localStorage.setItem('studentEmail', email);
        if (!localStorage.getItem('studentName')) {
          localStorage.setItem('studentName', fallbackName);
        }
        return { user: { name: localStorage.getItem('studentName'), email } };
      },

      async register({ name, email, password }) {
        if (CONFIG.USE_BACKEND) {
          const data = await request('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ name, email, password })
          });
          localStorage.setItem('authToken', data.token);
          localStorage.setItem('isLoggedIn', 'true');
          localStorage.setItem('studentName', name);
          localStorage.setItem('studentEmail', email);
          return data;
        }
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('studentName', name);
        localStorage.setItem('studentEmail', email);
        return { user: { name, email } };
      },

      logout() {
        localStorage.removeItem('authToken');
        localStorage.removeItem('isLoggedIn');
      },

      isAuthenticated() {
        return localStorage.getItem('isLoggedIn') === 'true';
      }
    },

    courses: {
      async getAll() {
        if (CONFIG.USE_BACKEND) {
          return request('/courses');
        }
        return Object.values(window.EDULEARN_COURSES || {});
      },

      async getById(courseId) {
        if (CONFIG.USE_BACKEND) {
          return request(`/courses/${encodeURIComponent(courseId)}`);
        }
        const catalog = window.EDULEARN_COURSES || {};
        return catalog[courseId] || catalog.python;
      }
    },

    progress: {
      getCompletedLessons(courseId) {
        return JSON.parse(localStorage.getItem(`${courseId}-completed`) || '[]');
      },

      async markLessonComplete(courseId, lessonIndex) {
        const completed = this.getCompletedLessons(courseId);
        if (!completed.includes(lessonIndex)) {
          completed.push(lessonIndex);
          localStorage.setItem(`${courseId}-completed`, JSON.stringify(completed));
        }

        // Track enrollment automatically
        const enrolled = JSON.parse(localStorage.getItem('enrolledCourses') || '[]');
        if (!enrolled.includes(courseId)) {
          enrolled.push(courseId);
          localStorage.setItem('enrolledCourses', JSON.stringify(enrolled));
        }

        if (CONFIG.USE_BACKEND) {
          return request(`/progress/${encodeURIComponent(courseId)}`, {
            method: 'PUT',
            body: JSON.stringify({ completedLessons: completed, lastLesson: lessonIndex })
          });
        }
        return completed;
      }
    },

    profile: {
      async get() {
        if (CONFIG.USE_BACKEND) {
          return request('/profile');
        }
        return {
          name: localStorage.getItem('studentName') || 'Student',
          email: localStorage.getItem('studentEmail') || 'student@example.com',
          bio: localStorage.getItem('studentBio') || '',
          pic: localStorage.getItem('studentPic') || '',
          enrolledCourses: JSON.parse(localStorage.getItem('enrolledCourses') || '[]')
        };
      },

      async update({ name, email, bio }) {
        localStorage.setItem('studentName', name);
        localStorage.setItem('studentEmail', email);
        localStorage.setItem('studentBio', bio);
        if (CONFIG.USE_BACKEND) {
          return request('/profile', {
            method: 'PUT',
            body: JSON.stringify({ name, email, bio })
          });
        }
        return { name, email, bio };
      }
    }
  };
})();
