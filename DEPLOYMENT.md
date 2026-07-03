# AI-Solutions Deployment Guide

This project is a Node.js, Express and PostgreSQL application. It is not a static website, so deploy it to a platform that supports a running Node server and a PostgreSQL database.

## Recommended Free Platform: Render

Render is the simplest option for this prototype because it can host:

- the Express web service
- a PostgreSQL database
- environment variables
- the `npm start` command

Free-plan note: Render free web services may sleep after inactivity. The first visit after a quiet period can take a little longer.

## Deployment Files Included

- `render.yaml` creates the Render web service and PostgreSQL database.
- `Procfile` supports platforms that expect a process declaration.
- `.env.example` lists required local and production environment variables.
- `package.json` includes `start`, `dev` and `seed:admin` scripts.
- `src/config/db.js` supports both local DB settings and production `DATABASE_URL`.
- `src/config/cloudinary.js` reads Cloudinary credentials from environment variables.

## Environment Variables

For local development, copy `.env.example` to `.env` and fill in:

```env
PORT=3000
NODE_ENV=development
DATABASE_URL=
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_NAME=ai_solutions
SESSION_SECRET=replace-this-with-a-long-random-secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

For Render production, use:

```env
NODE_ENV=production
SESSION_SECRET=generated-by-render-or-your-own-long-secret
DATABASE_URL=provided-by-render-postgresql
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Do not upload your real `.env` file to GitHub.

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Create a PostgreSQL database named `ai_solutions`.

3. Run the schema in pgAdmin or another PostgreSQL query tool:

```text
database/schema.sql
```

4. Seed the default admin:

```bash
npm run seed:admin
```

5. Start the app:

```bash
npm start
```

For development with auto-restart:

```bash
npm run dev
```

## Render Blueprint Deployment

1. Push this project to a GitHub repository.

2. Go to [Render](https://render.com) and sign in.

3. Click **New** and choose **Blueprint**.

4. Select your GitHub repository.

5. Render reads `render.yaml` and prepares:

- a free Node web service
- a free PostgreSQL database
- `DATABASE_URL`
- generated `SESSION_SECRET`

6. Click **Apply** or **Deploy**.

Render will run:

```bash
npm install
npm start
```

## Create Production Tables

After Render creates PostgreSQL, run the SQL in:

```text
database/schema.sql
```

You can connect with pgAdmin using Render's external database URL, or use any PostgreSQL query tool.

If your database existed before the Cloudinary image upload changes, also run:

```text
database/migrations/002_add_cloudinary_image_fields.sql
```

## Seed the Production Admin

Set your local `.env` temporarily to use the Render external database URL:

```env
DATABASE_URL=your_render_external_database_url
SESSION_SECRET=temporary-local-secret
```

Then run:

```bash
npm run seed:admin
```

Default admin:

```text
Email: admin@ai-solutions.local
Password: Admin@123
```

After logging in, change the password from the admin settings page.

## Post-Deployment Checklist

1. Open the public Render URL.
2. Test public navigation.
3. Ask Ally about services, website development, quotations and contact details.
4. Submit a contact enquiry.
5. Open `/admin/login`.
6. Log in and confirm the enquiry appears in the dashboard and enquiries table.
7. Upload a service, portfolio, blog and gallery image.
8. Confirm uploaded images load from Cloudinary URLs.
9. Delete an uploaded image item and confirm the admin page still works.
10. Test admin notifications and content CRUD pages.

## Assistant Deployment Note

Ally does not require paid APIs or API keys. The assistant loads local knowledge plugins from the project at startup, so it works on localhost and Render without extra configuration.

## Railway or Koyeb

The project can also run on platforms that support:

- Node.js
- PostgreSQL
- environment variables
- `npm install`
- `npm start`

Use the same environment variables listed above. If the platform provides a PostgreSQL connection string, set it as `DATABASE_URL`.
