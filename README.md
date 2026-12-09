# Preceptors Workshop Self-Assessment Website

A mobile-friendly reflection questionnaire based on the uploaded Preceptors Workshop questionnaire. It includes participant details, 17 reflection questions, and the three Personal Sankalpa prompts.

## Quick setup

### 1. Create the database
1. Create a project at https://supabase.com.
2. Open **SQL Editor** in the Supabase dashboard.
3. Paste and run the contents of `supabase.sql`.
4. In **Project Settings → API**, copy the project URL and publishable/anon key.

### 2. Add your project configuration
1. Copy `config.js.example` and rename the copy to `config.js`.
2. Put your Supabase URL and publishable/anon key in `config.js`.
3. In `index.html`, add this script tag immediately before `app.js`:
   `<script src="config.js"></script>`
4. Do not use a Supabase `service_role` key in browser code.

### 3. Test locally
Open `index.html` in a local web server (for example, VS Code's Live Server extension). Submit a test response and confirm it appears in Supabase's `assessment_responses` table.

### 4. Publish
1. Create a GitHub repository and upload the project files.
2. Import the repository into Vercel.
3. Deploy the static site. The project can be published as a static website.
4. Share the Vercel URL after testing on mobile.

## Important
- This starter is configured for written reflections, matching the uploaded questionnaire—not a 1–5 rating scale.
- The public page can insert responses. It does not include an admin dashboard.
- Reflection responses may be sensitive. Restrict database read access to authorised administrators, do not share admin/service keys, and confirm the data collection and privacy process with the workshop organisers.
- Before launch to 5,000 participants, test concurrent submissions and add spam protection/rate limiting. Do not treat a free tier as a guaranteed capacity or uptime commitment.
