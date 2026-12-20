# Arcvolt AI site

## Local setup

1. Run `npm install`.
2. Copy `.env.example` to `.env.local` and fill in the values needed for the features you use. Never commit `.env.local` or put server-only keys in `NEXT_PUBLIC_*` variables.
3. Run the SQL in `supabase/migrations/20261204000000_create_community_posts.sql` in the Supabase SQL Editor.
4. In Supabase Auth, enable email OTP and set the email template to include `{{ .Token }}` so members receive a code they can enter on the site. Enable Google OAuth, add its client credentials, and allow the local and production `/auth/callback` URLs. Use the Supabase callback URL shown in the Google provider settings.
5. Run `npm run dev` and open http://localhost:3000.

Email OTP is verified in the sign-in form; Google sign-in completes through `/auth/callback`. Members can publish community posts immediately; public visitors can read them. The database has no delete policy. Deletion goes through a server route that verifies `COMMUNITY_ADMIN_USER_ID` before using the server-only service role key.

Deploy by importing the repository into Vercel and setting **Root Directory** to `arcvolt-ai`. Add the required environment variables in the Vercel project settings (not in source files), then add the production callback URL to the Supabase Auth redirect allowlist.
