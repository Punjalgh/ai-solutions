module.exports = {
  id: 'development',
  quickQuestions: [
    'Can you build a website?',
    'What technologies do you use?'
  ],
  intents: [
    {
      id: 'web_development',
      title: 'Web Development',
      patterns: [
        'can you build a website',
        'website development',
        'web development',
        'build a web app',
        'create a business website',
        'customer portal',
        'admin dashboard',
        'responsive website',
        'can you make my website'
      ],
      keywords: ['website', 'web', 'app', 'portal', 'dashboard', 'responsive', 'frontend', 'backend'],
      groups: [['build', 'website'], ['web', 'development'], ['admin', 'dashboard'], ['customer', 'portal']],
      responses: [
        'Yes. AI-Solutions can prototype responsive websites, customer portals, admin dashboards and AI-powered web applications.',
        'A web project can include public pages, contact forms, PostgreSQL storage, admin management, charts, uploads and AI assistant support.',
        'For a website build, AI-Solutions would define the pages, users, content, data needs, admin controls and deployment plan before development.'
      ],
      suggestions: ['Do you build admin panels?', 'Can I request a quotation?', 'What technologies do you use?']
    },
    {
      id: 'mobile_apps',
      title: 'Mobile App Development',
      patterns: [
        'mobile app development',
        'do you build mobile apps',
        'android app',
        'ios app',
        'phone app',
        'tablet app',
        'customer mobile app',
        'app for staff'
      ],
      keywords: ['mobile', 'app', 'android', 'ios', 'phone', 'tablet', 'staff'],
      groups: [['mobile', 'app'], ['android'], ['ios'], ['phone', 'app']],
      responses: [
        'AI-Solutions can plan and prototype mobile app experiences where customers or staff need easy access to AI-powered features.',
        'A mobile concept might include notifications, dashboards, enquiry flows, AI guidance, user roles and integration with a backend database.',
        'For a mobile app enquiry, share the target users, key screens, required data and whether it should connect to an existing business system.'
      ],
      suggestions: ['Can I schedule a consultation?', 'How long does an app take?', 'Do you build cloud backends?']
    },
    {
      id: 'cloud_database',
      title: 'Cloud and Database Solutions',
      patterns: [
        'cloud solutions',
        'cloud hosting',
        'database solutions',
        'postgresql database',
        'cloud database',
        'deploy online',
        'host my app',
        'data storage',
        'database design'
      ],
      keywords: ['cloud', 'hosting', 'database', 'postgresql', 'deploy', 'storage', 'server', 'online'],
      groups: [['cloud', 'solutions'], ['database', 'solutions'], ['data', 'storage'], ['deploy', 'online']],
      responses: [
        'AI-Solutions can design cloud-ready systems with Express, PostgreSQL, secure sessions, admin workflows and deployment planning.',
        'Database solutions can store enquiries, services, events, blogs, galleries, testimonials, settings and analytics in structured tables.',
        'For deployment, AI-Solutions can prepare environment variables, PostgreSQL connection settings, static file serving and clear setup documentation.'
      ],
      suggestions: ['Can this deploy on Render?', 'What database do you use?', 'How secure is the database?']
    },
    {
      id: 'ui_ux',
      title: 'UI/UX Design',
      patterns: [
        'ui ux design',
        'user interface design',
        'user experience',
        'make website modern',
        'dashboard design',
        'prototype design',
        'responsive design',
        'professional design'
      ],
      keywords: ['ui', 'ux', 'interface', 'experience', 'design', 'responsive', 'prototype', 'modern'],
      groups: [['ui', 'ux'], ['user', 'experience'], ['responsive', 'design'], ['dashboard', 'design']],
      responses: [
        'AI-Solutions can design clean, responsive UI/UX for public websites, admin panels, dashboards and AI-powered workflows.',
        'Good UI/UX means clear navigation, accessible forms, readable tables, useful charts, consistent spacing and professional visual hierarchy.',
        'For prototypes, AI-Solutions focuses on interfaces that are easy to demonstrate, easy to explain and realistic for client-facing software.'
      ],
      suggestions: ['Can you design dashboards?', 'Can you build a website?', 'What is your process?']
    },
    {
      id: 'technologies',
      title: 'Technologies Used',
      patterns: [
        'what technologies do you use',
        'tech stack',
        'programming languages',
        'frameworks',
        'what database do you use',
        'node express postgres',
        'html css javascript',
        'software tools'
      ],
      keywords: ['technologies', 'tech', 'stack', 'node', 'express', 'postgresql', 'javascript', 'html', 'css'],
      groups: [['tech', 'stack'], ['node', 'express'], ['html', 'css'], ['what', 'database']],
      responses: [
        'This prototype uses HTML, CSS, JavaScript, Node.js, Express.js, EJS templates, PostgreSQL, sessions, bcryptjs and server-side validation.',
        'For AI-Solutions projects, the exact stack depends on the brief, but common building blocks include web frontends, backend APIs, PostgreSQL databases and secure admin tools.',
        'The current website is built for localhost and deployment with environment-based configuration, PostgreSQL storage and a local assistant knowledge system.'
      ],
      suggestions: ['Can this deploy on Render?', 'Do you build databases?', 'How secure is it?']
    }
  ]
};
