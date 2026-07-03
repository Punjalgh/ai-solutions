-- Create a PostgreSQL database named ai_solutions in pgAdmin first.
-- Then open this file in that database and run the script.

CREATE TABLE IF NOT EXISTS admins (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS enquiries (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  company VARCHAR(150) NOT NULL,
  country VARCHAR(100) NOT NULL,
  job_title VARCHAR(120) NOT NULL,
  job_details TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS services (
  id SERIAL PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  icon_label VARCHAR(20) NOT NULL,
  image_path VARCHAR(255),
  cloudinary_public_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS portfolio_items (
  id SERIAL PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  industry VARCHAR(100) NOT NULL,
  image_path VARCHAR(255),
  cloudinary_public_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS testimonials (
  id SERIAL PRIMARY KEY,
  project_name VARCHAR(150) NOT NULL,
  rating DECIMAL(2,1) NOT NULL,
  comment TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS events (
  id SERIAL PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  event_date DATE NOT NULL,
  location VARCHAR(150) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS blogs (
  id SERIAL PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  summary TEXT NOT NULL,
  category VARCHAR(100) NOT NULL,
  image_path VARCHAR(255),
  cloudinary_public_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS gallery_items (
  id SERIAL PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  image_label VARCHAR(100) NOT NULL,
  image_path VARCHAR(255),
  cloudinary_public_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS site_settings (
  id SERIAL PRIMARY KEY,
  setting_key VARCHAR(100) NOT NULL UNIQUE,
  setting_value VARCHAR(255) NOT NULL
);

INSERT INTO services (title, description, icon_label) VALUES
('AI Virtual Assistant', 'Conversational support tools that answer customer questions and assist employees with routine tasks.', 'VA'),
('Business Process Automation', 'Workflow automation that reduces repetitive admin tasks and improves operational speed.', 'BA'),
('Predictive Analytics', 'Data-driven dashboards that help businesses forecast demand, risks and customer behaviour.', 'PA'),
('AI Prototyping Solutions', 'Rapid proof-of-concept development for organisations exploring new AI product ideas.', 'AP'),
('Security Monitoring AI', 'Monitoring tools that flag unusual activity and support safer digital and physical environments.', 'SM'),
('Customer Experience AI', 'Personalised support and insight tools that improve customer satisfaction and engagement.', 'CX');

INSERT INTO portfolio_items (title, description, industry) VALUES
('HealthSync AI', 'Healthcare workflow and patient management platform.', 'Healthcare'),
('RetailMind', 'Retail analytics and customer behaviour intelligence.', 'Retail'),
('EduNova', 'Adaptive learning and education management system.', 'Education'),
('FleetPilot AI', 'Transport and logistics optimisation platform.', 'Transport'),
('SecureVision', 'AI-driven surveillance and security monitoring solution.', 'Security');

INSERT INTO testimonials (project_name, rating, comment) VALUES
('HealthSync AI', 4.8, 'Improved patient workflow visibility and reduced manual coordination time.'),
('RetailMind', 4.7, 'Helped the retail team understand customer behaviour and product demand trends.'),
('EduNova', 4.9, 'Created a strong adaptive learning experience for students and administrators.'),
('FleetPilot AI', 4.6, 'Supported better route planning and logistics decision-making.'),
('SecureVision', 4.8, 'Delivered a clear monitoring concept for AI-assisted security operations.');

INSERT INTO events (title, description, event_date, location) VALUES
('AI Innovation Webinar', 'A live webinar introducing practical AI opportunities for growing organisations.', '2026-07-10', 'Online'),
('Digital Employee Experience Workshop', 'A workshop on improving staff workflows with AI-powered tools.', '2026-08-05', 'London'),
('Smart Business Automation Demo', 'A demonstration of automation prototypes for business process improvement.', '2026-09-12', 'Online'),
('AI Prototyping Showcase', 'A showcase of rapid AI prototypes across healthcare, retail, education and logistics.', '2026-10-18', 'Manchester');

INSERT INTO blogs (title, summary, category) VALUES
('How AI Improves the Digital Employee Experience', 'A short article explaining how AI assistants and automation reduce friction in daily work.', 'Digital Employee Experience'),
('Business Automation Ideas for Small Companies', 'Practical examples of affordable automation prototypes for growing businesses.', 'Automation'),
('Using Predictive Analytics for Better Decisions', 'How predictive insight can help teams plan demand, staffing and customer support.', 'Analytics'),
('Why AI Prototyping Reduces Product Risk', 'How prototypes help organisations test software ideas before full development.', 'Business Innovation');

INSERT INTO gallery_items (title, description, image_label) VALUES
('AI Innovation Webinar Promotion', 'Promotional placeholder for the online AI innovation event.', 'Webinar Image'),
('Employee Experience Workshop', 'Promotional placeholder for the digital employee experience workshop.', 'Workshop Image'),
('Automation Demo Day', 'Promotional placeholder for a smart business automation demonstration.', 'Demo Image');

INSERT INTO site_settings (setting_key, setting_value) VALUES
('logo_file', 'ai_solutions_logo.png'),
('timezone', 'Europe/London'),
('ui_theme', 'Modern blue professional theme')
ON CONFLICT (setting_key) DO UPDATE
SET setting_value = EXCLUDED.setting_value;
