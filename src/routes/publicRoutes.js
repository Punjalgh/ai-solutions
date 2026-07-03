const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../config/db');
const { cleanBody, cleanText } = require('../utils/sanitize');
const { getAssistantReply } = require('../services/assistantEngine');

const router = express.Router();

function buildSolutionPlan(idea) {
  const text = idea.toLowerCase();
  const focus = text.includes('security') ? 'Security Monitoring AI'
    : text.includes('customer') || text.includes('support') ? 'Customer Experience AI'
      : text.includes('data') || text.includes('predict') || text.includes('forecast') ? 'Predictive Analytics'
        : text.includes('automation') || text.includes('workflow') ? 'Business Process Automation'
          : text.includes('assistant') || text.includes('chat') ? 'AI Virtual Assistant'
            : 'AI Prototyping Solutions';

  return {
    focus,
    summary: `Recommended starting point: ${focus}. AI-Solutions can shape this idea into a prototype that maps your workflow, tests the core AI feature and prepares a practical delivery plan.`,
    steps: [
      'Discovery workshop to define the business problem and users.',
      'Rapid AI prototype with a clickable workflow and sample data.',
      'Validation dashboard to measure value, risk and next-step cost.',
      'Implementation roadmap for launch, support and future scaling.'
    ],
    cta: 'Send this idea through the Contact page and the Sunderland team can turn it into a project brief.'
  };
}

router.get('/', async (req, res) => {
  const services = await db.query('SELECT * FROM services ORDER BY id LIMIT 3');
  const events = await db.query('SELECT * FROM events ORDER BY event_date ASC LIMIT 3');
  res.render('public/home', { title: 'Home', services, events });
});

router.get('/about', (req, res) => res.render('public/about', { title: 'About Us' }));

router.get('/services', async (req, res) => {
  const services = await db.query('SELECT * FROM services ORDER BY id');
  res.render('public/services', { title: 'Software Solutions', services });
});

router.get('/portfolio', async (req, res) => {
  const items = await db.query('SELECT * FROM portfolio_items ORDER BY id');
  res.render('public/portfolio', { title: 'Portfolio', items });
});

router.get('/feedback', async (req, res) => {
  const testimonials = await db.query('SELECT * FROM testimonials ORDER BY rating DESC');
  res.render('public/feedback', { title: 'Feedback and Ratings', testimonials });
});

router.get('/gallery-blog', async (req, res) => {
  const blogs = await db.query('SELECT * FROM blogs ORDER BY created_at DESC');
  const gallery = await db.query('SELECT * FROM gallery_items ORDER BY id');
  res.render('public/gallery-blog', { title: 'Gallery and Blog', blogs, gallery });
});

router.get('/events', async (req, res) => {
  const events = await db.query('SELECT * FROM events ORDER BY event_date ASC');
  res.render('public/events', { title: 'Events', events });
});

router.get('/contact', (req, res) => {
  res.render('public/contact', { title: 'Contact Us', formData: {}, validationErrors: [] });
});

router.post('/api/solution-plan', async (req, res) => {
  const idea = cleanText(req.body.idea || '');
  if (idea.length < 5) {
    return res.status(422).json({ error: 'Please describe your AI idea in a little more detail.' });
  }
  res.json(buildSolutionPlan(idea));
});

router.post('/api/assistant', async (req, res) => {
  const question = cleanText(req.body.question || '');
  if (!question) {
    return res.status(422).json({ answer: 'Please type a question first.' });
  }

  const context = req.body.context && typeof req.body.context === 'object' ? req.body.context : {};
  res.json(getAssistantReply(question, context));
});

router.post('/contact', [
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters.'),
  body('email').trim().isEmail().withMessage('Enter a valid email address.'),
  body('phone').trim().isLength({ min: 7 }).withMessage('Phone number must be at least 7 characters.'),
  body('company').trim().notEmpty().withMessage('Company name is required.'),
  body('country').trim().notEmpty().withMessage('Country is required.'),
  body('job_title').trim().notEmpty().withMessage('Job title is required.'),
  body('job_details').trim().isLength({ min: 10 }).withMessage('Job details must be at least 10 characters.')
], async (req, res) => {
  const validation = validationResult(req);
  const formData = cleanBody(req.body, ['name', 'email', 'phone', 'company', 'country', 'job_title', 'job_details']);

  if (!validation.isEmpty()) {
    return res.status(422).render('public/contact', {
      title: 'Contact Us',
      formData,
      validationErrors: validation.array()
    });
  }

  await db.query(
    `INSERT INTO enquiries (name, email, phone, company, country, job_title, job_details)
     VALUES ($1, $2, $3, $4, $5, $6, $7)`,
    [formData.name, formData.email, formData.phone, formData.company, formData.country, formData.job_title, formData.job_details]
  );

  req.flash('success', 'Thank you. Your enquiry has been sent to AI-Solutions.');
  res.redirect('/contact');
});

module.exports = router;
