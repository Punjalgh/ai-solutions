require('dotenv').config();

const path = require('path');
const express = require('express');
const session = require('express-session');
const PgSession = require('connect-pg-simple')(session);
const methodOverride = require('method-override');
const helmet = require('helmet');
const flash = require('connect-flash');

const db = require('./src/config/db');
const publicRoutes = require('./src/routes/publicRoutes');
const adminRoutes = require('./src/routes/adminRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

if (isProduction && !process.env.SESSION_SECRET) {
  throw new Error('SESSION_SECRET must be set in production.');
}

const sessionStore = new PgSession({
  pool: db.pool,
  tableName: 'user_sessions',
  createTableIfMissing: true
});

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src', 'views'));
app.set('trust proxy', isProduction ? 1 : false);

app.use((req, res, next) => {
  if (!isProduction) {
    console.log(`${req.method} ${req.originalUrl}`);
  }
  next();
});

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://cdn.jsdelivr.net", "https://cdnjs.cloudflare.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com", "https://cdnjs.cloudflare.com"],
      imgSrc: ["'self'", "data:", "https://res.cloudinary.com"]
    }
  }
}));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: isProduction ? '1d' : 0,
  etag: true
}));

app.use(session({
  key: 'ai_solutions_session',
  secret: process.env.SESSION_SECRET || 'development-secret-change-me',
  store: sessionStore,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProduction,
    maxAge: 1000 * 60 * 60 * 4
  }
}));

app.use(flash());
app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.admin = req.session.admin || null;
  res.locals.currentPath = req.path;
  next();
});

app.get('/healthz', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'ai-solutions' });
});

app.use('/', publicRoutes);
app.use('/admin', adminRoutes);

app.use((req, res) => {
  res.status(404).render('public/404', { title: 'Page not found' });
});

app.use((error, req, res, next) => {
  console.error(error.stack || error.message);
  const status = error.status || 500;
  if (req.originalUrl.startsWith('/admin')) {
    req.flash('error', status === 500 ? 'Something went wrong. Please try again.' : error.message);
    return res.redirect('/admin/dashboard');
  }
  res.status(status).render('public/404', { title: 'Page not found' });
});

db.testConnection()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`AI-Solutions prototype running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Database connection failed. Check .env and run database/schema.sql in PostgreSQL first.');
    console.error(error.message);
    process.exit(1);
  });
