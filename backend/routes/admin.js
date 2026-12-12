const express = require('express');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// All admin routes require valid JWT + admin role
router.use(authenticateToken, requireRole('admin'));

// GET /api/admin/stats (TODO: Connect to DB aggregation)
router.get('/stats', (req, res) => {
  res.json({
    totalStudents: 120,
    totalCourses: 10,
    certificatesIssued: 45,
    completionRate: '68%'
  });
});

// POST /api/admin/courses (TODO: Persist new course to DB)
router.post('/courses', (req, res) => {
  const { title, category, level } = req.body;
  if (!title || !category) {
    return res.status(400).json({ message: 'Title and category are required' });
  }
  return res.status(201).json({
    message: 'Course created (stub)',
    course: { id: title.toLowerCase().replace(/\s+/g, '-'), title, category, level: level || 'Beginner' }
  });
});

module.exports = router;
