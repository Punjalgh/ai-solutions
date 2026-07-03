module.exports = {
  id: 'support',
  quickQuestions: [],
  intents: [
    {
      id: 'maintenance',
      title: 'Maintenance and Support',
      patterns: [
        'maintenance and support',
        'support after launch',
        'technical support',
        'bug fixing',
        'help after project',
        'ongoing support',
        'website maintenance',
        'software updates',
        'can you maintain it'
      ],
      keywords: ['maintenance', 'support', 'bug', 'fix', 'aftercare', 'updates', 'ongoing', 'launch'],
      groups: [['technical', 'support'], ['after', 'launch'], ['bug', 'fixing'], ['software', 'updates']],
      responses: [
        'AI-Solutions can plan maintenance for updates, bug fixes, content changes, data checks and future improvements after launch.',
        'Ongoing support can include monitoring, admin help, small feature improvements, documentation and guidance for staff using the system.',
        'For prototypes, maintenance planning is useful because it shows how the project could grow into a reliable production service.'
      ],
      suggestions: ['How secure is it?', 'What is your process?', 'Can I request a quotation?']
    },
    {
      id: 'security_support',
      title: 'Security Support',
      patterns: [
        'how secure is it',
        'admin security',
        'password hashing',
        'data privacy',
        'secure login',
        'protect customer data',
        'database protection',
        'is customer data safe'
      ],
      keywords: ['secure', 'security', 'privacy', 'password', 'hashing', 'login', 'protect', 'data'],
      groups: [['data', 'privacy'], ['password', 'hashing'], ['secure', 'login'], ['protect', 'data']],
      responses: [
        'The prototype uses server-side validation, sanitisation, PostgreSQL parameterised queries, sessions and hashed admin passwords.',
        'Public users cannot access admin pages. Customers only submit enquiries and never create accounts or passwords.',
        'For production, AI-Solutions would also recommend HTTPS, backups, strong session secrets, restricted admin access and careful hosting settings.'
      ],
      suggestions: ['Do customers need accounts?', 'What database do you use?', 'Tell me about cybersecurity.']
    },
    {
      id: 'local_assistant',
      title: 'Ally Assistant Technology',
      patterns: [
        'how does ally work',
        'does ally need an api key',
        'is ally free',
        'local knowledge base',
        'does chatbot use paid api',
        'assistant plugin architecture',
        'can ally answer questions'
      ],
      keywords: ['ally', 'assistant', 'api', 'free', 'local', 'knowledge', 'plugin', 'chatbot'],
      groups: [['ally', 'work'], ['api', 'key'], ['local', 'knowledge'], ['plugin', 'architecture']],
      responses: [
        'Ally works from local AI-Solutions knowledge plugins inside the project, so it can run on localhost or free hosting without paid AI API keys.',
        'The assistant uses intent detection, phrase matching, synonyms, keyword groups, partial matching and simple fuzzy matching to stay focused on company topics.',
        'Each knowledge area is a separate plugin, which makes it easier to add new company knowledge later without rewriting the core assistant engine.'
      ],
      suggestions: ['What can Ally answer?', 'What services do you offer?', 'Tell me about AI assistants.']
    }
  ]
};
