# Photography Portfolio

A portfolio website for a photographer with a built-in admin panel.

- **Public site:** Home (hero + featured work + services), Portfolio (filterable gallery with lightbox), About, Book a Session
- **Admin panel** (`/admin`): manage bookings, upload/organize photos, categories, services & prices, and all site text/contact info

Built with React + Vite + TypeScript, Supabase (database, auth, image storage), deployed on Render.

---

## 1. Set up Supabase (one time)

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor → New query**, paste everything in [`supabase/schema.sql`](supabase/schema.sql), and click **Run**.
3. **Authentication → Users → Add user**: create your brother's login (email + password, tick *Auto Confirm User*).
4. **Authentication → Sign In / Providers**: turn **off** "Allow new users to sign up".
5. Back in the SQL Editor, make him an admin:
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'HIS_EMAIL_HERE';
   ```
6. **Project Settings → API**: copy the **Project URL** and the **anon public** key.

## 2. Run locally

```bash
cp .env.example .env     # then paste your Supabase URL + anon key into .env
npm install
npm run dev
```

- Website: http://localhost:5173
- Admin: http://localhost:5173/admin

## 3. Deploy to Render

1. Push this folder to a GitHub repo.
2. In Render: **New → Blueprint**, pick the repo. It reads [`render.yaml`](render.yaml) automatically.
   *(Or **New → Static Site**: build command `npm ci && npm run build`, publish directory `dist`, and add a rewrite rule `/*` → `/index.html`.)*
3. Set the environment variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Deploy. Optionally add his custom domain under **Settings → Custom Domains**.

> The anon key is safe to expose in the browser — the database security rules in `schema.sql` make sure only admins can change anything.

## Using the admin panel

| Page | What it does |
|---|---|
| **Bookings** | See booking requests, change status (new → confirmed → completed), delete |
| **Photos** | Upload many photos at once, set titles, category, order; ★ = shown on home page |
| **Categories** | The filter buttons on the Portfolio page |
| **Services** | Packages and prices shown on the home page and booking form |
| **Site Info** | Name, tagline, hero image, about text, profile photo, contact & social links |
