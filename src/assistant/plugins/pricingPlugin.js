module.exports = {
  id: 'pricing',
  quickQuestions: [
    'Can I request a quotation?',
    'How long does a project take?'
  ],
  intents: [
    {
      id: 'quote',
      title: 'Pricing and Quotations',
      patterns: [
        'can i request a quotation',
        'can i get a quote',
        'how much does it cost',
        'pricing',
        'price',
        'cost',
        'budget',
        'estimate',
        'is it affordable',
        'project quote'
      ],
      keywords: ['quotation', 'quote', 'price', 'pricing', 'cost', 'budget', 'estimate', 'affordable'],
      groups: [['request', 'quotation'], ['get', 'quote'], ['how', 'much'], ['project', 'cost']],
      responses: [
        'Yes. You can request a quotation through the Contact page by describing your project, company, role and job details.',
        'Pricing depends on scope, pages, features, data, integrations, security needs, design complexity and support requirements.',
        'AI-Solutions focuses on affordable prototyping first, so businesses can test an idea before committing to a larger production system.'
      ],
      suggestions: ['What affects the price?', 'Can I schedule a consultation?', 'What information do you need?']
    },
    {
      id: 'timeline',
      title: 'Project Timelines',
      patterns: [
        'how long does a project take',
        'project timeline',
        'development time',
        'delivery time',
        'when can it be ready',
        'how many weeks',
        'duration',
        'turnaround time'
      ],
      keywords: ['timeline', 'duration', 'time', 'weeks', 'delivery', 'ready', 'turnaround'],
      groups: [['how', 'long'], ['project', 'timeline'], ['delivery', 'time'], ['development', 'time']],
      responses: [
        'Timeline depends on project size. A focused prototype can be quicker, while a complete system needs discovery, design, development, testing and deployment.',
        'A typical flow is consultation, requirements, UI/UX planning, build, testing, deployment setup and maintenance planning.',
        'For a realistic timeline, AI-Solutions would review the features, data sources, user roles, integrations and deadline first.'
      ],
      suggestions: ['What is your process?', 'Can I request a quotation?', 'What information do you need?']
    },
    {
      id: 'consultation',
      title: 'Consultation',
      patterns: [
        'can i schedule a consultation',
        'book a consultation',
        'request a meeting',
        'talk to your team',
        'discuss my project',
        'free consultation',
        'project discussion',
        'how do i start'
      ],
      keywords: ['consultation', 'meeting', 'schedule', 'book', 'discuss', 'talk', 'start'],
      groups: [['schedule', 'consultation'], ['book', 'meeting'], ['discuss', 'project'], ['how', 'start']],
      responses: [
        'Yes. Use the Contact page to request a consultation and include your project idea in the Job details field.',
        'A consultation usually covers your business problem, target users, desired features, available data, timeline and budget direction.',
        'The easiest next step is to send an enquiry. The admin team can then review it and decide the best service fit.'
      ],
      suggestions: ['How can I contact your company?', 'What information do you need?', 'Can I request a quotation?']
    },
    {
      id: 'requirements',
      title: 'Project Requirements',
      patterns: [
        'what information do you need',
        'project requirements',
        'what should i provide',
        'start a project',
        'project brief',
        'describe my idea',
        'what details are needed'
      ],
      keywords: ['requirements', 'provide', 'brief', 'idea', 'details', 'problem', 'users', 'data'],
      groups: [['project', 'requirements'], ['what', 'provide'], ['project', 'brief'], ['describe', 'idea']],
      responses: [
        'Helpful details include the business problem, target users, required features, available data, deadline, budget direction and expected outcome.',
        'For AI projects, explain what should be automated, predicted, monitored or improved, and who will use the result.',
        'A clear brief helps AI-Solutions recommend the right route: website, AI assistant, automation, analytics, mobile app, database or support project.'
      ],
      suggestions: ['What services do you offer?', 'Can I schedule a consultation?', 'How long does a project take?']
    }
  ]
};
