module.exports = {
  id: 'company',
  quickQuestions: [
    'What services do you offer?',
    'How can I contact your company?'
  ],
  intents: [
    {
      id: 'overview',
      title: 'Company Information',
      patterns: [
        'what is ai solutions',
        'who are ai solutions',
        'tell me about your company',
        'company overview',
        'what does your company do',
        'what kind of business are you',
        'are you an ai company',
        'what can your company do'
      ],
      keywords: ['company', 'business', 'overview', 'ai-solutions', 'about', 'organisation', 'agency'],
      groups: [['company'], ['what', 'do'], ['who', 'are'], ['about', 'business']],
      responses: [
        'AI-Solutions is an AI software solutions company focused on practical software, automation, AI assistants, prototypes and digital tools for organisations.',
        'AI-Solutions helps businesses turn AI ideas into useful software: websites, dashboards, automation flows, assistants, data systems and support tools.',
        'The company presents a professional AI solutions service model: understand the problem, design the right prototype, build the software and support future improvement.'
      ],
      suggestions: ['What services do you offer?', 'What industries do you serve?', 'Can I request a consultation?']
    },
    {
      id: 'mission',
      title: 'Mission and Values',
      patterns: [
        'what is your mission',
        'company mission',
        'what are your values',
        'innovate support empower',
        'future of digital employee experience',
        'why does ai solutions exist'
      ],
      keywords: ['mission', 'values', 'innovate', 'support', 'empower', 'employee', 'experience'],
      groups: [['mission'], ['innovate', 'support'], ['employee', 'experience']],
      responses: [
        'AI-Solutions mission is to innovate, promote and deliver the future of digital employee experience through practical AI software.',
        'The mission is to make AI useful and approachable: improve workflows, support decision-making and empower teams with smarter digital tools.',
        'Innovate, Support and Empower means creating useful technology, guiding clients through adoption and giving businesses tools they can confidently use.'
      ],
      suggestions: ['How do you support businesses?', 'What is your process?']
    },
    {
      id: 'industries',
      title: 'Industries Served',
      patterns: [
        'what industries do you serve',
        'which sectors do you work with',
        'who can use your services',
        'what businesses do you help',
        'do you work with healthcare',
        'do you support retail',
        'education ai',
        'logistics ai',
        'security industry'
      ],
      keywords: ['industries', 'sectors', 'healthcare', 'retail', 'education', 'logistics', 'security', 'businesses', 'startups'],
      groups: [['industries'], ['sectors'], ['who', 'use'], ['businesses', 'help']],
      responses: [
        'AI-Solutions serves healthcare, retail, education, transport and logistics, security monitoring, small businesses and general operations teams.',
        'The portfolio shows AI concepts for patient workflows, retail analytics, adaptive learning, fleet optimisation and security monitoring.',
        'AI-Solutions is suitable for organisations that need affordable AI prototypes, customer-facing software, dashboards or workflow automation.'
      ],
      suggestions: ['Show me the portfolio.', 'Tell me about RetailMind.', 'Tell me about HealthSync AI.']
    },
    {
      id: 'out_of_scope',
      title: 'Out of Scope',
      patterns: [
        'do my homework',
        'write my assignment',
        'politics',
        'medical advice',
        'random general knowledge',
        'solve my school work',
        'who is the president',
        'tell me a joke unrelated',
        'write an essay for school'
      ],
      keywords: ['homework', 'assignment', 'politics', 'medical', 'unrelated', 'random', 'president'],
      groups: [['do', 'homework'], ['write', 'assignment'], ['medical', 'advice']],
      responses: [
        "I'm the AI Solutions virtual assistant. I can help with our software development services, AI solutions, consultations, pricing, technical support, and company information. Please ask me something related to our company or services."
      ],
      suggestions: ['What services do you offer?', 'Can I request a quotation?', 'How can I contact your company?']
    }
  ]
};
