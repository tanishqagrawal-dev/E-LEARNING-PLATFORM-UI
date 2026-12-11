require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*' }));
app.use(express.json());

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'edulearn-backend', timestamp: new Date().toISOString() });
});

// Sample Courses Endpoint (TODO WoC 2027: Move to MongoDB / PostgreSQL)
const sampleCourses = [
  { id: 'webdev', title: 'Web Development', category: 'Web', level: 'Beginner', duration: '3h 20m' },
  { id: 'python', title: 'Python Programming', category: 'Programming', level: 'Beginner', duration: '4h 10m' },
  { id: 'datasci', title: 'Data Science', category: 'AI & Data', level: 'Intermediate', duration: '3h 45m' }
];

app.get('/api/courses', (req, res) => {
  res.json(sampleCourses);
});

app.get('/api/courses/:id', (req, res) => {
  const course = sampleCourses.find((c) => c.id === req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  return res.json(course);
});

// Auth Stubs (TODO WoC 2027: Add bcryptjs + JWT + DB persistence)
app.post('/api/auth/register', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: 'Name and email are required' });
  }
  return res.status(201).json({
    token: 'demo-jwt-token',
    user: { name, email }
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }
  return res.json({
    token: 'demo-jwt-token',
    user: { name: email.split('@')[0], email }
  });
});

// AI Tutor Endpoint Stub (TODO WoC 2027: Connect LLM provider via API key in .env)
app.post('/api/ai/ask', (req, res) => {
  const { question, courseId } = req.body;
  if (!question) return res.status(400).json({ message: 'Question is required' });
  return res.json({
    answer: `AI Tutor stub response for "${question}" (course: ${courseId || 'general'}). Connect an LLM API key in backend/.env to enable live responses.`
  });
});

// Certificate Verification Stub
app.get('/api/certificates/verify/:certId', (req, res) => {
  res.json({
    verified: false,
    certId: req.params.certId,
    message: 'Database verification not yet connected (WoC 2027 issue).'
  });
});

app.listen(PORT, () => {
  console.log(`EduLearn backend running on http://localhost:${PORT}`);
});
