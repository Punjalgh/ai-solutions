module.exports = {
  id: 'faq',
  quickQuestions: [],
  intents: [
    {
      id: 'customer_accounts',
      title: 'Customer Accounts',
      patterns: [
        'do customers need accounts',
        'do users create accounts',
        'do customers need passwords',
        'do public users log in',
        'can customers access admin',
        'is there customer registration'
      ],
      keywords: ['customers', 'accounts', 'passwords', 'registration', 'login', 'admin'],
      groups: [['customers', 'accounts'], ['customers', 'passwords'], ['public', 'users'], ['customer', 'registration']],
      responses: [
        'No. Public customers do not create accounts and do not provide passwords. They only submit enquiries through the Contact page.',
        'Only authorised admins use the password-protected admin panel. Public visitors can browse the site, use Ally and submit the contact form.',
        'The customer journey is intentionally simple: learn about services, ask Ally questions, view portfolio content and submit an enquiry.'
      ],
      suggestions: ['What fields are on the contact form?', 'How secure is it?', 'How can I contact your company?']
    },
    {
      id: 'admin_panel',
      title: 'Admin Panel',
      patterns: [
        'what can admins do',
        'admin panel features',
        'admin dashboard',
        'manage enquiries',
        'manage blogs',
        'manage gallery',
        'manage services',
        'content management'
      ],
      keywords: ['admin', 'dashboard', 'manage', 'content', 'enquiries', 'blogs', 'gallery', 'services'],
      groups: [['admin', 'panel'], ['manage', 'enquiries'], ['manage', 'blogs'], ['content', 'management']],
      responses: [
        'Admins can view enquiries, search enquiries, delete enquiries, manage services, portfolio items, feedback, events, blogs and gallery items.',
        'The dashboard shows enquiry totals, country/category insights, charts, recent enquiries and notifications for new activity.',
        'The admin area is protected by sessions and hashed passwords so public visitors cannot access management pages.'
      ],
      suggestions: ['Can admins upload photos?', 'How secure is the admin panel?', 'What analytics are shown?']
    },
    {
      id: 'uploads',
      title: 'Gallery and Blog Uploads',
      patterns: [
        'can admins upload photos',
        'upload gallery image',
        'upload blog image',
        'manage gallery photos',
        'add article image',
        'image upload feature'
      ],
      keywords: ['upload', 'image', 'photo', 'gallery', 'blog', 'article'],
      groups: [['upload', 'photos'], ['gallery', 'image'], ['blog', 'image'], ['image', 'upload']],
      responses: [
        'Yes. Admins can upload images for gallery and blog items through the admin content management pages.',
        'Uploaded images are stored on Cloudinary, while PostgreSQL stores the image URL and Cloudinary public ID for display and cleanup.',
        'The upload control accepts image files and keeps the prototype realistic for a client or academic demonstration.'
      ],
      suggestions: ['Tell me about the blog.', 'What can admins do?', 'Can this deploy on Render?']
    },
    {
      id: 'deployment',
      title: 'Deployment FAQ',
      patterns: [
        'can this deploy on render',
        'free deployment',
        'deploy for free',
        'render hosting',
        'railway deployment',
        'koyeb deployment',
        'does ally work online',
        'production hosting'
      ],
      keywords: ['deploy', 'deployment', 'render', 'railway', 'koyeb', 'hosting', 'production', 'free'],
      groups: [['deploy', 'render'], ['free', 'deployment'], ['production', 'hosting'], ['ally', 'online']],
      responses: [
        'Yes. The project is prepared for Render with `render.yaml`, PostgreSQL support, environment variables and `npm start`.',
        'The same code works locally and in production. Local development can use DB_HOST settings, while deployment platforms can use DATABASE_URL.',
        'Ally works online without paid APIs because it loads local knowledge plugins from the project at startup.'
      ],
      suggestions: ['Does Ally need an API key?', 'What environment variables are needed?', 'What database do you use?']
    },
    {
      id: 'testing',
      title: 'Testing FAQ',
      patterns: [
        'how should i test the website',
        'manual testing',
        'test cases',
        'what should i demonstrate',
        'how to test contact form',
        'test admin dashboard',
        'responsive testing'
      ],
      keywords: ['test', 'testing', 'manual', 'cases', 'demonstrate', 'responsive'],
      groups: [['manual', 'testing'], ['test', 'cases'], ['test', 'contact'], ['admin', 'dashboard']],
      responses: [
        'Test navigation, contact form validation, database submission, admin login/logout, dashboard counts, CRUD pages, responsiveness and Ally responses.',
        'For a demo, submit a contact enquiry first, then log in as admin and show that the enquiry appears in the dashboard and enquiries table.',
        'Responsive testing should include desktop, tablet and mobile widths, especially the navigation, charts, forms, notification popup and Ally chat.'
      ],
      suggestions: ['What can admins do?', 'How does the contact form work?', 'Can I request a quotation?']
    }
  ]
};
