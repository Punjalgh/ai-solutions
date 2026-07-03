# AI-Solutions Manual Test Cases

Use this file to test the prototype before demonstrating the CET333 assignment.

## Navigation Links

| Test | Steps | Expected Result |
| --- | --- | --- |
| Public navigation | Click Home, About, Services, Portfolio, Feedback, Gallery & Blog, Events and Contact. | Each page opens correctly with consistent header and footer. |
| Admin link | Click Admin in the public navigation. | The admin login page opens. |
| Footer links | Click Services, Past Solutions, Events and Contact Us in the footer. | Each link opens the correct page. |

## Contact Form Validation

| Test | Steps | Expected Result |
| --- | --- | --- |
| Empty form | Open Contact Us and submit without typing anything. | Browser and server validation prevent invalid submission. |
| Invalid email | Enter text that is not an email address. | The page shows a valid email error. |
| Short job details | Enter fewer than 10 characters in Job details. | The page shows a job details validation error. |
| Required fields | Leave any required field blank. | The form asks for the missing information. |

## Contact Form Database Submission

| Test | Steps | Expected Result |
| --- | --- | --- |
| Submit valid enquiry | Complete Name, Email address, Phone number, Company name, Country, Job title and Job details. | A success message appears. |
| Check admin dashboard | Log in to admin after submitting. | Total enquiries increases by 1. |
| Check database | Run `SELECT * FROM enquiries ORDER BY id DESC;` in pgAdmin Query Tool. | The new enquiry appears with the submitted data. |

## Admin Login and Logout

| Test | Steps | Expected Result |
| --- | --- | --- |
| Correct login | Use `admin@ai-solutions.local` and `Admin@123`. | Admin dashboard opens. |
| Wrong login | Use an incorrect password. | Login fails with an error message. |
| Protected route | Log out and open `/admin/dashboard`. | User is redirected to `/admin/login`. |
| Logout | Click Logout in the admin sidebar. | Session ends and login page appears. |

## Admin Dashboard Enquiry Count

| Test | Steps | Expected Result |
| --- | --- | --- |
| Total count | Submit one enquiry, then open dashboard. | Total Enquiries card shows the updated count. |
| Country analytics | Submit enquiries from different countries. | Enquiries by country chart updates. |
| Job title analytics | Submit enquiries with different job titles. | Enquiries by job title chart updates. |
| Recent table | Submit an enquiry. | Recent enquiries table shows the latest enquiry. |

## Admin CRUD Pages

| Test | Steps | Expected Result |
| --- | --- | --- |
| Services CRUD | Add, edit and delete a service. | The service list updates correctly. |
| Portfolio CRUD | Add, edit and delete a portfolio item. | The portfolio list updates correctly. |
| Events CRUD | Add, edit and delete an event. | The events list updates correctly. |
| Blogs CRUD | Add, edit and delete a blog item. | The blog list updates correctly. |
| Gallery CRUD | Add, edit and delete a gallery item. | The gallery list updates correctly. |

## Enquiry Management

| Test | Steps | Expected Result |
| --- | --- | --- |
| Search | Search by name, company, country or job title. | Matching enquiries are displayed. |
| View details | Click View beside an enquiry. | Full enquiry details are shown. |
| Delete | Click Delete beside an enquiry. | The enquiry is removed from the list and database. |

## Responsive Layout

| Test | Steps | Expected Result |
| --- | --- | --- |
| Desktop | Open the site at a wide browser size. | Multi-column layouts display cleanly. |
| Tablet | Resize browser to around 768px width. | Cards and page sections reflow without overlap. |
| Mobile | Resize browser to around 390px width. | Menu collapses, forms stack vertically, text remains readable. |
| Admin mobile | Open the admin panel on a narrow viewport. | Sidebar stacks above content and tables scroll horizontally. |

## Chatbot Responses

| Test | Steps | Expected Result |
| --- | --- | --- |
| Services question | Ask "What services do you offer?" | Chatbot lists AI-Solutions service areas. |
| Events question | Ask "What events are coming up?" | Chatbot mentions webinars, workshops, demos and showcase. |
| Contact question | Ask "How do I contact you?" | Chatbot explains the contact form fields. |
| Portfolio question | Ask "What projects are in the portfolio?" | Chatbot mentions HealthSync AI, RetailMind, EduNova, FleetPilot AI and SecureVision. |
| Company question | Ask "What is AI-Solutions?" | Chatbot explains the company mission. |
