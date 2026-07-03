module.exports = {
  id: 'portfolio',
  quickQuestions: [],
  intents: [
    {
      id: 'portfolio',
      title: 'Portfolio',
      patterns: [
        'show me your portfolio',
        'past solutions',
        'previous projects',
        'case studies',
        'what have you built',
        'portfolio items',
        'client projects',
        'examples of work'
      ],
      keywords: ['portfolio', 'past', 'projects', 'case', 'built', 'examples', 'solutions'],
      groups: [['portfolio'], ['past', 'solutions'], ['case', 'studies'], ['what', 'built']],
      responses: [
        'The portfolio includes HealthSync AI, RetailMind, EduNova, FleetPilot AI and SecureVision across healthcare, retail, education, logistics and security.',
        'AI-Solutions portfolio examples show how AI can support workflows, analytics, learning systems, fleet optimisation and monitoring.',
        'Visit the Portfolio page for the full list of past solution cards and industry-focused descriptions.'
      ],
      suggestions: ['Tell me about HealthSync AI.', 'Tell me about RetailMind.', 'What industries do you serve?']
    },
    {
      id: 'portfolio_items',
      title: 'Portfolio Items',
      patterns: [
        'healthsync ai',
        'retailmind',
        'edunova',
        'fleetpilot ai',
        'securevision',
        'healthcare workflow',
        'retail analytics',
        'adaptive learning',
        'fleet optimisation',
        'security monitoring solution'
      ],
      keywords: ['healthsync', 'retailmind', 'edunova', 'fleetpilot', 'securevision', 'healthcare', 'retail', 'education', 'logistics'],
      groups: [['healthsync'], ['retailmind'], ['edunova'], ['fleetpilot'], ['securevision']],
      responses: [
        'HealthSync AI supports healthcare workflow and patient management. RetailMind focuses on retail analytics and customer behaviour intelligence.',
        'EduNova is an adaptive learning and education management concept, while FleetPilot AI supports transport and logistics optimisation.',
        'SecureVision demonstrates AI-driven surveillance and security monitoring, showing how AI can support risk awareness.'
      ],
      suggestions: ['Show me your portfolio.', 'What industries do you serve?', 'Tell me about security AI.']
    },
    {
      id: 'feedback',
      title: 'Feedback and Ratings',
      patterns: [
        'customer reviews',
        'ratings',
        'feedback',
        'testimonials',
        'star ratings',
        'satisfaction score',
        'reviews page',
        'what do customers say'
      ],
      keywords: ['reviews', 'ratings', 'feedback', 'testimonials', 'stars', 'satisfaction', 'customers'],
      groups: [['customer', 'reviews'], ['star', 'ratings'], ['feedback'], ['customers', 'say']],
      responses: [
        'The Feedback page shows ratings including HealthSync AI 4.8/5, RetailMind 4.7/5, EduNova 4.9/5, FleetPilot AI 4.6/5 and SecureVision 4.8/5.',
        'AI-Solutions displays feedback through review cards, star ratings and an overall satisfaction-style presentation.',
        'The ratings support the website’s client-facing story by showing strong outcomes across healthcare, retail, education, logistics and security examples.'
      ],
      suggestions: ['Show me your portfolio.', 'What services do you offer?', 'Can I request a quotation?']
    },
    {
      id: 'blog_gallery',
      title: 'Blog and Gallery',
      patterns: [
        'blog',
        'gallery',
        'gallery and blog',
        'blog articles',
        'photo gallery',
        'promotional articles',
        'ai articles',
        'business innovation blog',
        'automation article'
      ],
      keywords: ['blog', 'gallery', 'articles', 'photos', 'promotional', 'innovation', 'automation'],
      groups: [['gallery', 'blog'], ['blog', 'articles'], ['photo', 'gallery'], ['ai', 'articles']],
      responses: [
        'The Gallery and Blog page contains promotional images and article cards about AI, automation, digital employee experience and business innovation.',
        'Admins can manage gallery and blog items, including uploaded images, so the public page can stay fresh for demonstrations.',
        'The blog content helps explain AI-Solutions expertise in a more engaging way than service cards alone.'
      ],
      suggestions: ['What articles are included?', 'Can admins upload photos?', 'Tell me about events.']
    },
    {
      id: 'events',
      title: 'Events',
      patterns: [
        'upcoming events',
        'events timeline',
        'ai innovation webinar',
        'digital employee experience workshop',
        'automation demo',
        'ai prototyping showcase',
        'workshops',
        'webinars'
      ],
      keywords: ['events', 'timeline', 'webinar', 'workshop', 'demo', 'showcase', 'upcoming'],
      groups: [['upcoming', 'events'], ['ai', 'webinar'], ['automation', 'demo'], ['prototyping', 'showcase']],
      responses: [
        'Upcoming event examples include AI Innovation Webinar, Digital Employee Experience Workshop, Smart Business Automation Demo and AI Prototyping Showcase.',
        'The Events page presents a timeline of promotional and educational activities for AI-Solutions.',
        'Events are useful for demonstrating AI ideas, explaining automation and showing how digital employee experience can improve.'
      ],
      suggestions: ['Can I schedule a consultation?', 'What is AI prototyping?', 'How can I contact your company?']
    }
  ]
};
