require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const createCrudRouter = require('./routes/crud');
const uploadRouter = require('./routes/upload');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health
app.get('/api/ping', (req, res) => {
  res.json({ ok: true, time: Date.now() });
});

// Simple env-based admin login (replace with DB-backed auth later)
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body || {};
  const ADMIN_USER = process.env.ADMIN_USER || 'admin';
  const ADMIN_PASS = process.env.ADMIN_PASS || 'admin123';
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    return res.json({ ok: true, token: 'local-dev-token', user: { username } });
  }
  return res.status(401).json({ ok: false, message: 'Invalid credentials' });
});

// CRUD resource routes — key is route path, value is [table_name, [...fields]]
const resourceMap = {
  news: ['news', ['title', 'excerpt', 'content', 'category', 'image', 'author', 'date', 'tags']],
  gallery: ['gallery_items', ['title', 'category', 'description', 'image', 'date']],
  programs: ['programs', ['slug', 'name', 'age_range', 'schedule', 'description', 'curriculum', 'approach', 'goals', 'highlights']],
  teachers: ['teachers', ['name', 'position', 'education', 'experience', 'certification', 'photo']],
  testimonials: ['testimonials', ['name', 'child', 'photo', 'rating', 'text']],
  faq: ['faq_items', ['category', 'question', 'answer']],
  calendar: ['calendar_events', ['date', 'event', 'type', 'description']],
  achievements: ['achievements', ['title', 'category', 'achiever', 'year', 'description', 'image']],
  downloads: ['downloads', ['title', 'description', 'file_path', 'file_size', 'file_type', 'category']],
  ppdb: ['ppdb_registrations', ['child_name', 'parent_name', 'program', 'status', 'data']],
  contact: ['contact_messages', ['name', 'email', 'phone', 'message']],
};

for (const [route, [table, fields]] of Object.entries(resourceMap)) {
  app.use(`/api/${route}`, createCrudRouter(table, fields));
}

// Upload route (no auth for now — add production guard later)
app.use('/api/upload', uploadRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ ok: false, error: err.message || 'Server error' });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
