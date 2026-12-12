require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 5000;

// Trust Cloudflare / Render reverse proxy headers for accurate rate limiting
app.set('trust proxy', 1);

// Security HTTP headers
app.use(helmet());

// Strict CORS allowlist
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:8000')
  .split(',')
  .map((o) => o.trim());

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      return cb(new Error('Blocked by CORS policy'));
    }
  })
);

app.use(express.json({ limit: '100kb' }));

// Rate limiters for auth & AI endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many auth requests, please try again later.' }
});

const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'AI Tutor rate limit reached. Please wait a minute.' }
});

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'edulearn-backend', timestamp: new Date().toISOString() });
});

// Sample Courses Endpoint (TODO: Move to MongoDB / PostgreSQL)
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

// Auth Stubs (TODO: Add bcryptjs + JWT + DB persistence)
app.post('/api/auth/register', authLimiter, (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ message: 'Name and email are required' });
  }
  return res.status(201).json({
    token: 'demo-jwt-token',
    user: { name, email, role: 'student' }
  });
});

app.post('/api/auth/login', authLimiter, (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }
  return res.json({
    token: 'demo-jwt-token',
    user: { name: email.split('@')[0], email, role: 'student' }
  });
});

// AI Tutor Endpoint Stub
app.post('/api/ai/ask', aiLimiter, (req, res) => {
  const { question, courseId } = req.body;
  if (!question) return res.status(400).json({ message: 'Question is required' });
  return res.json({
    answer: `AI Tutor stub response for "${question}" (course: ${courseId || 'general'}). Connect LLM_API_KEY in backend/.env to enable live responses.`
  });
});

// Certificate Verification Stub
app.get('/api/certificates/verify/:certId', (req, res) => {
  res.json({
    verified: false,
    certId: req.params.certId,
    message: 'Database verification not yet connected.'
  });
});

// Admin Routes (JWT + Admin role protected)
app.use('/api/admin', adminRoutes);

app.listen(PORT, () => {
  console.log(`EduLearn backend running on http://localhost:${PORT}`);
});
