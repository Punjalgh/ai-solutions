# AI-Solutions CET333 Prototype

AI-Solutions is a complete responsive prototype website for a fictional AI software solutions company. It includes a customer-facing website, a floating chatbot widget, a PostgreSQL-backed contact form, and a password-protected admin panel for managing enquiries and content.

## Technologies Used

- HTML, CSS and JavaScript
- Node.js and Express.js
- PostgreSQL with prepared statements through `pg`
- EJS templates
- Cloudinary image hosting with `multer-storage-cloudinary`
- Sessions with PostgreSQL session storage
- `bcryptjs` password hashing
- Server-side validation with `express-validator`

## Folder Structure

```text
ai-solutions/
  database/
    schema.sql
  public/
    css/styles.css
    images/ai_solutions_logo.png
    js/main.js
  scripts/
    seedAdmin.js
  src/
    assistant/
      pluginLoader.js
      plugins/
    config/cloudinary.js
    config/db.js
    middleware/auth.js
    services/assistantEngine.js
    routes/adminRoutes.js
    routes/publicRoutes.js
    utils/sanitize.js
    views/
      admin/
      partials/
      public/
  .env.example
  package.json
  README.md
  TESTING.md
  server.js
```

## Database Setup

1. In pgAdmin, create a PostgreSQL database named `ai_solutions`.

2. Open `database/schema.sql` in pgAdmin Query Tool while connected to the `ai_solutions` database, then run the script.

3. Copy `.env.example` to `.env`.

4. Update the database settings in `.env`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_NAME=ai_solutions
SESSION_SECRET=write-a-long-random-secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

5. Install project packages:

```bash
npm install
```

6. Create the default admin account:

```bash
npm run seed:admin
```

If you already created the database before the gallery/blog image upload feature was added, also run:

```text
database/migrations/001_add_gallery_blog_images.sql
```

If you are upgrading an existing database for Cloudinary image uploads on services, portfolio, blogs and gallery, also run:

```text
database/migrations/002_add_cloudinary_image_fields.sql
```

## Cloudinary Setup

1. Create a free Cloudinary account at `https://cloudinary.com`.
2. Open the Cloudinary dashboard.
3. Copy your cloud name, API key and API secret.
4. Add them to `.env` locally and to your Render environment variables:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Admin uploads for services, portfolio, blogs and gallery are sent directly to Cloudinary. The PostgreSQL database stores the Cloudinary image URL in `image_path` and the Cloudinary public ID in `cloudinary_public_id`.

## How to Run Locally

```bash
npm start
```

Open the website at:

```text
http://localhost:3000
```

Open the admin panel at:

```text
http://localhost:3000/admin/login
```

## Hosting

This project is prepared for Render hosting with `render.yaml`. See `DEPLOYMENT.md` for beginner-friendly step-by-step instructions.

## AI Assistant

Ally, the AI Assistant, works completely from local AI-Solutions knowledge plugins stored inside the project. It uses intent matching, keyword groups, phrase matching, synonyms, partial matching and simple fuzzy matching, so it can run on localhost or deployment without paid APIs, API keys or external AI services.

## Default Admin Login

```text
Email: admin@ai-solutions.local
Password: Admin@123
```

The password is hashed with `bcryptjs` before it is stored in the database.

## Logo Files

The app currently uses:

```text
public/images/ai_solutions_logo.png
```

If your assignment folder includes `ai_solutions_logo.png` and `ai_solutions_logo.jpg`, place them in `public/images/` as supporting brand assets. The SVG version is already used throughout the website and admin panel.

## Assignment Features Covered

- Home page with hero, logo, tagline and calls to action
- About page with company overview and mission
- Services page with AI software solution cards
- Portfolio page with the provided past solution examples
- Feedback page with professional rating cards
- Gallery and Blog page with promotional placeholders and article cards
- Events page with an upcoming events timeline
- Contact form with exactly the required public customer fields
- No public account creation and no public password field
- Floating Ally chatbot with a local knowledge base, suggested questions, typing indicator and contextual follow-up support
- PostgreSQL database storage for enquiries and content
- Admin login, logout and protected admin routes
- Dashboard showing enquiry totals, countries, job titles and recent enquiries
- Enquiry search, detail view and delete
- CRUD pages for services, portfolio, events, blogs and gallery items
- Cloudinary image uploads for services, portfolio, blogs and gallery
- Admin password change page
- Site controls placeholder page

## 10-Minute Demonstration Video Plan

1. Introduce AI-Solutions and explain that it is a fictional AI software company.
2. Show the public website navigation on desktop.
3. Present the Home page hero, logo, tagline and chatbot.
4. Open Services, Portfolio, Feedback, Gallery and Events pages to show assignment alignment.
5. Submit a test enquiry on the Contact Us page.
6. Explain that customers do not create accounts or enter passwords.
7. Log in to the admin panel.
8. Show the dashboard enquiry count and simple analytics cards.
9. Open the enquiries page, search for the submitted enquiry, view details and delete if needed.
10. Demonstrate one content management page by adding or editing a service, event, blog or gallery item.
11. Show the password change page and site controls placeholder.
12. Resize the browser or use mobile view to demonstrate responsive design.
