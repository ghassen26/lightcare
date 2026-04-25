# Deploying LightCare to Vercel

LightCare is ready to be deployed to Vercel. Since Vercel uses serverless functions and does not support persistent local SQLite databases or local file storage for uploads, the project has been configured to use PostgreSQL and handle these constraints.

## Prerequisites
1. A GitHub account with the project pushed to a repository.
2. A Vercel account linked to your GitHub.
3. A PostgreSQL database (Vercel Postgres, Supabase, or Prisma Postgres).
4. A Google Maps API key (with Billing enabled).

## Deployment Steps

### Step 1: Push Project to GitHub
Make sure all your code is committed and pushed to your GitHub repository. Note that `.env.local` should **not** be committed.

### Step 2: Import into Vercel
1. Go to your Vercel Dashboard.
2. Click **Add New** > **Project**.
3. Import your LightCare GitHub repository.

### Step 3: Add PostgreSQL Database
You need a PostgreSQL database for production.
- **Vercel Postgres**: You can add this directly in the Vercel dashboard under the "Storage" tab of your project.
- **Supabase**: Create a project on Supabase, get the connection string (Transaction mode), and use that.
- **Prisma Postgres**: Create a database via Prisma Data Platform.

### Step 4: Configure Environment Variables
In the Vercel deployment settings, under **Environment Variables**, add the following:
- `DATABASE_URL`: Your PostgreSQL connection string.
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`: Your Google Maps API key.
- `NEXT_PUBLIC_APP_URL`: Your Vercel domain (e.g., `https://lightcare-sfax.vercel.app`).

### Step 5: Run Migrations
Vercel will automatically run `npm run build`, which triggers `prisma generate && next build`.
However, your database schema needs to be initialized. Once the database is connected, you must run the migration against your production DB.
You can run this locally while connected to your production DB or via a GitHub Action:
```bash
npx prisma migrate deploy
```
*(Make sure your local `.env` has the production `DATABASE_URL` temporarily if you run this locally, or run it through your CI/CD pipeline).*

### Step 6: Deploy and Test
1. Click **Deploy** in Vercel.
2. Once the build finishes, open the live link.
3. Verify the following pages:
   - `/` (Citizen Reporting Flow)
   - `/admin` (Operations Dashboard)
   - `/admin/teams` (Team Management)

## Google Maps API Key Notes
- **Never hardcode** your API key in the codebase.
- In Google Cloud Console, restrict your API key to:
  - `http://localhost:3000/*` (for local development)
  - `https://your-vercel-domain.vercel.app/*` (for production)
- Ensure the Maps JavaScript API is enabled.

## Image Uploads on Vercel
**Important:** Vercel's filesystem is ephemeral. Files uploaded to `/public/uploads` will disappear when the serverless function spins down.
- **Local Development:** The current upload logic writes to `public/uploads` and will work perfectly on your local machine.
- **Production (Vercel):** You must replace the local upload logic in `src/app/api/upload/route.ts` with a cloud storage provider such as **Vercel Blob**, **Cloudinary**, or **Supabase Storage**.
- The frontend will still function correctly if you skip uploading an image during the citizen reporting flow.
