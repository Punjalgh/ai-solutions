module.exports = {
  id: 'contact',
  quickQuestions: [
    'How can I contact your company?'
  ],
  intents: [
    {
      id: 'details',
      title: 'Contact Information',
      patterns: [
        'how can i contact your company',
        'contact details',
        'phone number',
        'email address',
        'where are you located',
        'business address',
        'working hours',
        'opening hours',
        'how do i message you'
      ],
      keywords: ['contact', 'phone', 'email', 'address', 'location', 'hours', 'message', 'sunderland'],
      groups: [['contact'], ['phone'], ['email'], ['working', 'hours'], ['where', 'located']],
      responses: [
        'AI-Solutions is based in Sunderland, United Kingdom. Phone: +44 191 555 0184. Email: hello@ai-solutions.co.uk. Working hours are Monday to Friday, 9:00 A.M. to 6:00 P.M. GMT.',
        'You can contact AI-Solutions through the Contact page or by using the listed Sunderland business phone and email details.',
        'For project enquiries, the Contact page is best because it stores your request for the admin team to review.'
      ],
      suggestions: ['Can I request a quotation?', 'What fields are on the contact form?', 'Can I schedule a consultation?']
    },
    {
      id: 'contact_form',
      title: 'Contact Form',
      patterns: [
        'what fields are on the contact form',
        'submit enquiry',
        'send enquiry',
        'do customers need accounts',
        'do i need a password',
        'contact form validation',
        'what details should i enter'
      ],
      keywords: ['form', 'fields', 'enquiry', 'submit', 'account', 'password', 'validation'],
      groups: [['contact', 'form'], ['submit', 'enquiry'], ['need', 'password'], ['customers', 'accounts']],
      responses: [
        'Customers do not create accounts and do not provide passwords. The form asks for name, email address, phone number, company name, country, job title and job details.',
        'Submitted enquiries are stored in PostgreSQL so authorised admins can review customer inquiry numbers and recent submissions.',
        'The contact form uses server-side validation to keep the enquiry data clear and suitable for admin review.'
      ],
      suggestions: ['How is data stored?', 'Can admins view enquiries?', 'How can I contact your company?']
    }
  ]
};
