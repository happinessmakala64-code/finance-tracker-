require('dotenv').config();

const path = require('path');
const fs = require('fs');
const express = require('express');
const cookieParser = require('cookie-parser');

const store = require('./utils/store');
const auth = require('./utils/auth');
const helpers = require('./utils/helpers');

const app = express();
const PORT = process.env.PORT || 3000;

store.ensureDataFiles();
seedAdmin();

app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Frontend is served from the same Node.js process (single web service).
app.use(express.static(path.join(__dirname, 'public')));

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// API routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/transactions', require('./routes/transactionRoutes'));
app.use('/api/accounts', require('./routes/accountRoutes'));
app.use('/api/budgets', require('./routes/budgetRoutes'));
app.use('/api/payments', require('./routes/paymentRoutes'));
app.use('/api/subscriptions', require('./routes/subscriptionRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

// Root route -> public/index.html
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

// 404 for unknown API endpoints
app.use('/api', (req, res) => res.status(404).json({ error: 'Endpoint not found.' }));

// Fallback: serve a known static file if present, otherwise 404 page
app.use((req, res) => {
  const filePath = path.join(__dirname, 'public', req.path);
  if (req.path && req.path.indexOf('..') === -1 && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    return res.sendFile(filePath);
  }
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

// Centralised error handler (covers multer upload errors too)
app.use((err, req, res, next) => {
  if (err && err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ error: 'File is too large (maximum 5 MB).' });
  }
  if (err) return res.status(400).json({ error: err.message || 'Bad request.' });
  next();
});

app.listen(PORT, () => {
  console.log(`Finance Tracker (Malawi) running at http://localhost:${PORT}`);
});

function seedAdmin() {
  const admins = store.findWhere('users', (u) => u.role === 'admin');
  if (admins.length) return;
  const email = (process.env.ADMIN_EMAIL || 'admin@finance.mw').toLowerCase();
  const password = process.env.ADMIN_PASSWORD || 'admin123';
  store.insert('users', {
    id: helpers.uid('usr'),
    name: 'Administrator',
    email,
    phone: '',
    passwordHash: auth.hashPassword(password),
    role: 'admin',
    status: 'active',
    plan: 'onetime',
    ownership: 'owned',
    paidInstallments: 5,
    totalPaid: 35000,
    remaining: 0,
    createdAt: helpers.nowISO(),
    updatedAt: helpers.nowISO()
  });
  console.log('Default administrator created. Email:', email);
}
