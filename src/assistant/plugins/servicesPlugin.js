module.exports = {
  id: 'services',
  quickQuestions: [
    'Tell me about AI assistants.',
    'Can I request a quotation?'
  ],
  intents: [
    {
      id: 'overview',
      title: 'Services Overview',
      patterns: [
        'what services do you offer',
        'what solutions do you provide',
        'what products do you have',
        'what can your company do',
        'list your services',
        'show your services',
        'software solutions',
        'ai solutions offered',
        'what can you build'
      ],
      keywords: ['services', 'solutions', 'products', 'offer', 'provide', 'build', 'software'],
      groups: [['services'], ['solutions', 'provide'], ['what', 'offer'], ['what', 'build']],
      responses: [
        'AI-Solutions offers AI assistants, business process automation, predictive analytics, AI prototyping, security monitoring AI, customer experience AI, web development, mobile apps, cloud-ready systems and database solutions.',
        'The main service areas are AI software, automation, analytics dashboards, custom web apps, mobile app planning, cloud deployment support, cybersecurity-aware systems, UI/UX and maintenance.',
        'AI-Solutions can help you design, prototype and build practical digital products such as customer portals, admin dashboards, AI assistants, workflow tools and data-driven reports.'
      ],
      suggestions: ['Can you build a website?', 'Tell me about AI assistants.', 'Can I request a quotation?']
    },
    {
      id: 'ai_assistant',
      title: 'AI Assistants',
      patterns: [
        'tell me about ai assistants',
        'can you build a chatbot',
        'virtual assistant service',
        'customer support bot',
        'ai smart knowledge',
        'faq assistant',
        'website assistant',
        'ally assistant',
        'support assistant'
      ],
      keywords: ['assistant', 'chatbot', 'bot', 'virtual', 'ally', 'faq', 'support', 'conversation'],
      groups: [['ai', 'assistant'], ['build', 'chatbot'], ['customer', 'support'], ['faq', 'assistant']],
      responses: [
        'Yes. AI-Solutions can prototype AI assistants for FAQs, customer support, service guidance, internal staff help and enquiry triage.',
        'An AI assistant can guide users, answer common questions, recommend services, collect enquiry details and reduce repetitive support work.',
        'For this website, Ally is an example of a local knowledge-based assistant that works without paid APIs and stays focused on AI-Solutions.'
      ],
      suggestions: ['How does Ally work?', 'Can it answer customer questions?', 'How much does it cost?']
    },
    {
      id: 'automation',
      title: 'AI Automation',
      patterns: [
        'ai automation',
        'business process automation',
        'automate workflow',
        'workflow automation',
        'reduce repetitive tasks',
        'automate staff work',
        'process automation',
        'smart business automation'
      ],
      keywords: ['automation', 'automate', 'workflow', 'process', 'repetitive', 'tasks', 'efficiency'],
      groups: [['ai', 'automation'], ['automate', 'workflow'], ['business', 'process'], ['repetitive', 'tasks']],
      responses: [
        'AI automation helps businesses reduce repetitive tasks, move information faster and give staff more time for valuable work.',
        'AI-Solutions can prototype automation for enquiry routing, approvals, reporting, reminders, support triage, data entry support and workflow dashboards.',
        'A good automation project starts by mapping your current process, finding delays and building a small prototype to prove value.'
      ],
      suggestions: ['What is your process?', 'Can I request a consultation?', 'What industries use automation?']
    },
    {
      id: 'machine_learning',
      title: 'Machine Learning Services',
      patterns: [
        'machine learning services',
        'predictive analytics',
        'data prediction',
        'forecast demand',
        'ml solution',
        'business intelligence',
        'customer behaviour prediction',
        'analytics dashboard'
      ],
      keywords: ['machine', 'learning', 'predictive', 'analytics', 'forecast', 'prediction', 'data', 'dashboard'],
      groups: [['machine', 'learning'], ['predictive', 'analytics'], ['forecast', 'demand'], ['data', 'prediction']],
      responses: [
        'Machine learning can help forecast demand, identify patterns, prioritise risks and turn business data into clearer decisions.',
        'AI-Solutions can create analytics prototypes with dashboards, trend charts, prediction summaries and sample machine-learning workflows.',
        'For a first version, the team would define the question, review available data, create an explainable prototype and test whether the insight is useful.'
      ],
      suggestions: ['Tell me about Predictive Analytics.', 'Do you build dashboards?', 'How long does a project take?']
    },
    {
      id: 'cybersecurity',
      title: 'Cybersecurity and Security AI',
      patterns: [
        'cybersecurity',
        'security monitoring ai',
        'ai security',
        'protect data',
        'secure software',
        'surveillance ai',
        'risk monitoring',
        'detect threats',
        'security features'
      ],
      keywords: ['cybersecurity', 'security', 'secure', 'monitoring', 'risk', 'threat', 'protect', 'surveillance'],
      groups: [['security', 'monitoring'], ['protect', 'data'], ['secure', 'software'], ['detect', 'threats']],
      responses: [
        'AI-Solutions can design security-aware prototypes with validation, access control planning, audit thinking and safe handling of customer data.',
        'Security Monitoring AI can flag unusual activity, support risk monitoring and help teams respond faster, while keeping human review important.',
        'For production, AI-Solutions would recommend HTTPS, strong passwords, hashed admin credentials, database protection, backups and controlled admin access.'
      ],
      suggestions: ['How secure is the admin panel?', 'Tell me about SecureVision.', 'Do customers need accounts?']
    }
  ]
};
