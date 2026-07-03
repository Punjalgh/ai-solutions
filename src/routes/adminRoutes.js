const express = require('express');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const { body, validationResult } = require('express-validator');
const db = require('../config/db');
const cloudinary = require('../config/cloudinary');
const { requireAdmin, redirectIfLoggedIn } = require('../middleware/auth');
const { cleanBody, cleanText } = require('../utils/sanitize');

const router = express.Router();

const cloudinaryStorage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    const extensionlessName = file.originalname
      .toLowerCase()
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    return {
      folder: `ai-solutions/${req.params.type || 'content'}`,
      resource_type: 'image',
      allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
      public_id: `${Date.now()}-${extensionlessName || 'image'}`
    };
  }
});

const upload = multer({
  storage: cloudinaryStorage,
  fileFilter: (req, file, callback) => {
    if (!file.mimetype.startsWith('image/')) {
      return callback(new Error('Only image files can be uploaded.'));
    }
    callback(null, true);
  },
  limits: { fileSize: 2 * 1024 * 1024 }
});
const uploadImage = upload.single('image');

function handleImageUpload(req, res, next) {
  uploadImage(req, res, (error) => {
    if (!error) return next();
    req.flash('error', error.message || 'Image upload failed. Please check the file and Cloudinary settings.');
    return res.redirect(req.get('Referrer') || `/admin/content/${req.params.type || ''}`);
  });
}

async function deleteCloudinaryImage(publicId) {
  if (!publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error(`Cloudinary delete failed for ${publicId}: ${error.message}`);
  }
}

const resourceConfig = {
  services: {
    table: 'services',
    title: 'Services',
    fields: ['title', 'description', 'icon_label'],
    labels: { title: 'Service name', description: 'Description', icon_label: 'Icon label' },
    imageField: true
  },
  portfolio: {
    table: 'portfolio_items',
    title: 'Portfolio Items',
    fields: ['title', 'description', 'industry'],
    labels: { title: 'Solution name', description: 'Description', industry: 'Industry' },
    imageField: true
  },
  testimonials: {
    table: 'testimonials',
    title: 'Feedback',
    fields: ['project_name', 'rating', 'comment'],
    labels: { project_name: 'Project name', rating: 'Rating', comment: 'Customer comment' }
  },
  events: {
    table: 'events',
    title: 'Events',
    fields: ['title', 'description', 'event_date', 'location'],
    labels: { title: 'Event name', description: 'Description', event_date: 'Date', location: 'Location' }
  },
  blogs: {
    table: 'blogs',
    title: 'Blogs',
    fields: ['title', 'summary', 'category'],
    labels: { title: 'Article title', summary: 'Summary', category: 'Category' },
    imageField: true
  },
  gallery: {
    table: 'gallery_items',
    title: 'Gallery Items',
    fields: ['title', 'description', 'image_label'],
    labels: { title: 'Image title', description: 'Description', image_label: 'Placeholder label' },
    imageField: true
  }
};

async function buildAdminNotifications(req) {
  const readNotifications = new Set(req.session.readNotifications || []);
  const recentEnquiries = await db.query(
    `SELECT id, name, company, country, job_title, created_at
     FROM enquiries
     ORDER BY created_at DESC
     LIMIT 8`
  );

  return recentEnquiries.map((item) => {
    const id = `enquiry-${item.id}`;
    return {
      id,
      url: `/admin/enquiries/${item.id}`,
      label: `New enquiry from ${item.company}`,
      detail: `${item.name} - ${item.job_title} - ${item.country}`,
      time: item.created_at,
      unread: !readNotifications.has(id),
      record: item
    };
  });
}

async function getRecordNavigation(table, id, orderColumn = 'id') {
  const currentId = Number(id);
  if (!Number.isInteger(currentId)) {
    return { previous: null, next: null };
  }

  const previousRows = await db.query(
    `SELECT id FROM ${table} WHERE ${orderColumn} > $1 ORDER BY ${orderColumn} ASC LIMIT 1`,
    [currentId]
  );
  const nextRows = await db.query(
    `SELECT id FROM ${table} WHERE ${orderColumn} < $1 ORDER BY ${orderColumn} DESC LIMIT 1`,
    [currentId]
  );

  return {
    previous: previousRows[0] || null,
    next: nextRows[0] || null
  };
}

router.get('/login', redirectIfLoggedIn, (req, res) => {
  res.render('admin/login', { title: 'Admin Login' });
});

router.get('/forgot-password', redirectIfLoggedIn, (req, res) => {
  res.render('admin/forgot-password', { title: 'Forgot Password' });
});

router.post('/login', redirectIfLoggedIn, async (req, res) => {
  const email = cleanText(req.body.email);
  const password = req.body.password || '';
  const admins = await db.query('SELECT * FROM admins WHERE email = $1 LIMIT 1', [email]);

  if (!admins.length || !(await bcrypt.compare(password, admins[0].password_hash))) {
    req.flash('error', 'Invalid email or password.');
    return res.redirect('/admin/login');
  }

  req.session.admin = { id: admins[0].id, name: admins[0].name, email: admins[0].email };
  res.redirect('/admin/dashboard');
});

router.post('/logout', requireAdmin, (req, res) => {
  req.session.destroy(() => res.redirect('/admin/login'));
});

router.use(async (req, res, next) => {
  if (!req.session.admin) return next();

  try {
    const adminNotifications = await buildAdminNotifications(req);
    res.locals.adminNotifications = adminNotifications;
    res.locals.adminUnreadCount = adminNotifications.filter((item) => item.unread).length;
    res.locals.adminRecentEnquiries = adminNotifications.map((item) => item.record);
  } catch (error) {
    res.locals.adminNotifications = [];
    res.locals.adminUnreadCount = 0;
  }

  next();
});

router.post('/notifications/read-all', requireAdmin, (req, res) => {
  const ids = Array.isArray(req.body.ids) ? req.body.ids.map(cleanText).filter(Boolean) : [];
  const current = new Set(req.session.readNotifications || []);
  ids.forEach((id) => current.add(id));
  req.session.readNotifications = Array.from(current);
  res.json({ unreadCount: 0 });
});

router.post('/notifications/:id/read', requireAdmin, (req, res) => {
  const notificationId = cleanText(req.params.id);
  const current = new Set(req.session.readNotifications || []);
  current.add(notificationId);
  req.session.readNotifications = Array.from(current);
  res.json({ success: true });
});

router.get('/dashboard', requireAdmin, async (req, res) => {
  const [total] = await db.query('SELECT COUNT(*) AS count FROM enquiries');
  const [servicesTotal] = await db.query('SELECT COUNT(*) AS count FROM services');
  const [portfolioTotal] = await db.query('SELECT COUNT(*) AS count FROM portfolio_items');
  const [eventsTotal] = await db.query('SELECT COUNT(*) AS count FROM events');
  const [blogsTotal] = await db.query('SELECT COUNT(*) AS count FROM blogs');
  const [galleryTotal] = await db.query('SELECT COUNT(*) AS count FROM gallery_items');
  const byCountry = await db.query('SELECT country, COUNT(*)::int AS count FROM enquiries GROUP BY country ORDER BY count DESC LIMIT 6');
  const byJobTitle = await db.query('SELECT job_title, COUNT(*)::int AS count FROM enquiries GROUP BY job_title ORDER BY count DESC LIMIT 6');
  const trend = await db.query(
    `SELECT TO_CHAR(created_at::date, 'Mon DD') AS label, COUNT(*)::int AS count
     FROM enquiries
     WHERE created_at >= CURRENT_DATE - INTERVAL '13 days'
     GROUP BY created_at::date
     ORDER BY created_at::date`
  );
  const recent = res.locals.adminRecentEnquiries || await db.query('SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 8');
  res.render('admin/dashboard', {
    title: 'Dashboard',
    total: Number(total.count),
    systemStats: {
      services: Number(servicesTotal.count),
      portfolio: Number(portfolioTotal.count),
      events: Number(eventsTotal.count),
      blogs: Number(blogsTotal.count),
      gallery: Number(galleryTotal.count)
    },
    byCountry,
    byJobTitle,
    trend,
    recent
  });
});

router.get('/enquiries', requireAdmin, async (req, res) => {
  const search = cleanText(req.query.search || '');
  const like = `%${search}%`;
  const enquiries = search
    ? await db.query(
      `SELECT * FROM enquiries
       WHERE name ILIKE $1 OR email ILIKE $2 OR company ILIKE $3 OR country ILIKE $4 OR job_title ILIKE $5
       ORDER BY created_at DESC`,
      [like, like, like, like, like]
    )
    : await db.query('SELECT * FROM enquiries ORDER BY created_at DESC');

  res.render('admin/enquiries', { title: 'Enquiries', enquiries, search });
});

router.get('/enquiries/:id', requireAdmin, async (req, res) => {
  const rows = await db.query('SELECT * FROM enquiries WHERE id = $1 LIMIT 1', [req.params.id]);
  if (!rows.length) return res.status(404).render('admin/not-found', { title: 'Not found' });
  const recordNav = await getRecordNavigation('enquiries', req.params.id);
  res.render('admin/enquiry-detail', { title: 'Enquiry Details', enquiry: rows[0], recordNav });
});

router.delete('/enquiries/:id', requireAdmin, async (req, res) => {
  await db.query('DELETE FROM enquiries WHERE id = $1', [req.params.id]);
  req.flash('success', 'Enquiry deleted.');
  res.redirect('/admin/enquiries');
});

router.get('/content/:type', requireAdmin, async (req, res) => {
  const config = resourceConfig[req.params.type];
  if (!config) return res.status(404).render('admin/not-found', { title: 'Not found' });
  const rows = await db.query(`SELECT * FROM ${config.table} ORDER BY id DESC`);
  res.render('admin/content-list', { title: config.title, type: req.params.type, config, rows });
});

router.get('/content/:type/new', requireAdmin, (req, res) => {
  const config = resourceConfig[req.params.type];
  if (!config) return res.status(404).render('admin/not-found', { title: 'Not found' });
  res.render('admin/content-form', { title: `New ${config.title}`, type: req.params.type, config, item: {}, action: 'create' });
});

router.post('/content/:type', requireAdmin, handleImageUpload, async (req, res) => {
  const config = resourceConfig[req.params.type];
  if (!config) return res.status(404).render('admin/not-found', { title: 'Not found' });
  const data = cleanBody(req.body, config.fields);
  const dbFields = [...config.fields];
  const values = config.fields.map((field) => data[field]);
  if (config.imageField) {
    dbFields.push('image_path', 'cloudinary_public_id');
    values.push(req.file ? req.file.path : '', req.file ? req.file.filename : '');
  }
  const placeholders = dbFields.map((_, index) => `$${index + 1}`).join(', ');
  await db.query(
    `INSERT INTO ${config.table} (${dbFields.join(', ')}) VALUES (${placeholders})`,
    values
  );
  req.flash('success', `${config.title} item created.`);
  res.redirect(`/admin/content/${req.params.type}`);
});

router.get('/content/:type/:id/edit', requireAdmin, async (req, res) => {
  const config = resourceConfig[req.params.type];
  if (!config) return res.status(404).render('admin/not-found', { title: 'Not found' });
  const rows = await db.query(`SELECT * FROM ${config.table} WHERE id = $1 LIMIT 1`, [req.params.id]);
  if (!rows.length) return res.status(404).render('admin/not-found', { title: 'Not found' });
  const recordNav = await getRecordNavigation(config.table, req.params.id);
  res.render('admin/content-form', { title: `Edit ${config.title}`, type: req.params.type, config, item: rows[0], action: 'edit', recordNav });
});

router.put('/content/:type/:id', requireAdmin, handleImageUpload, async (req, res) => {
  const config = resourceConfig[req.params.type];
  if (!config) return res.status(404).render('admin/not-found', { title: 'Not found' });
  const existingRows = await db.query(`SELECT * FROM ${config.table} WHERE id = $1 LIMIT 1`, [req.params.id]);
  if (!existingRows.length) return res.status(404).render('admin/not-found', { title: 'Not found' });
  const data = cleanBody(req.body, config.fields);
  const dbFields = [...config.fields];
  const values = config.fields.map((field) => data[field]);
  let oldCloudinaryPublicId = null;
  if (config.imageField && req.file) {
    dbFields.push('image_path', 'cloudinary_public_id');
    values.push(req.file.path, req.file.filename);
    oldCloudinaryPublicId = existingRows[0].cloudinary_public_id;
  }
  const setSql = dbFields.map((field, index) => `${field} = $${index + 1}`).join(', ');
  await db.query(
    `UPDATE ${config.table} SET ${setSql} WHERE id = $${dbFields.length + 1}`,
    [...values, req.params.id]
  );
  if (oldCloudinaryPublicId) {
    await deleteCloudinaryImage(oldCloudinaryPublicId);
  }
  req.flash('success', `${config.title} item updated.`);
  res.redirect(`/admin/content/${req.params.type}`);
});

router.delete('/content/:type/:id', requireAdmin, async (req, res) => {
  const config = resourceConfig[req.params.type];
  if (!config) return res.status(404).render('admin/not-found', { title: 'Not found' });
  const rows = config.imageField
    ? await db.query(`SELECT cloudinary_public_id FROM ${config.table} WHERE id = $1 LIMIT 1`, [req.params.id])
    : [];
  await db.query(`DELETE FROM ${config.table} WHERE id = $1`, [req.params.id]);
  if (config.imageField && rows.length) {
    await deleteCloudinaryImage(rows[0].cloudinary_public_id);
  }
  req.flash('success', `${config.title} item deleted.`);
  res.redirect(`/admin/content/${req.params.type}`);
});

router.get('/settings/password', requireAdmin, (req, res) => {
  res.render('admin/change-password', { title: 'Change Password', validationErrors: [] });
});

router.post('/settings/password', requireAdmin, [
  body('current_password').notEmpty().withMessage('Current password is required.'),
  body('new_password').isLength({ min: 8 }).withMessage('New password must be at least 8 characters.'),
  body('confirm_password').custom((value, { req }) => value === req.body.new_password).withMessage('Passwords must match.')
], async (req, res) => {
  const validation = validationResult(req);
  if (!validation.isEmpty()) {
    return res.status(422).render('admin/change-password', { title: 'Change Password', validationErrors: validation.array() });
  }

  const rows = await db.query('SELECT * FROM admins WHERE id = $1 LIMIT 1', [req.session.admin.id]);
  if (!rows.length || !(await bcrypt.compare(req.body.current_password, rows[0].password_hash))) {
    req.flash('error', 'Current password is incorrect.');
    return res.redirect('/admin/settings/password');
  }

  const hash = await bcrypt.hash(req.body.new_password, 12);
  await db.query('UPDATE admins SET password_hash = $1 WHERE id = $2', [hash, req.session.admin.id]);
  req.flash('success', 'Password changed.');
  res.redirect('/admin/dashboard');
});

router.get('/settings/site', requireAdmin, async (req, res) => {
  const settings = await db.query('SELECT * FROM site_settings ORDER BY setting_key');
  res.render('admin/site-settings', { title: 'Site Controls', settings });
});

module.exports = router;
