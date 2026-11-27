# Arun Kumar — Cinematic Portfolio v1.0

A Next.js portfolio starter using the agreed visual direction: cinematic black/red website, original orange/blue logo, supplied portrait, WhatsApp + Instagram links, a client enquiry form, Supabase storage, a private admin page, and Resend email notifications.

## Included
- Responsive home, about, skills, services, coming-soon work gallery and contact sections.
- Supplied portrait and logo in `public/images/`.
- Client enquiry form with browser-side validation and consent checkbox.
- Supabase table integration (`enquiries`) and private `/admin` login/dashboard.
- Resend notification API route targeting `Akpgy10@gmail.com`.
- WhatsApp direct contact: `+91 9944755795`.
- Instagram: `https://www.instagram.com/the_so_called_editor/`.

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Configure the environment variables as described below.
5. Run `npm run dev` and open `http://localhost:3000`.

Without Supabase environment values, the portfolio renders in demo mode. The enquiry form deliberately does not pretend to save submissions.

## Supabase setup
1. Create a Supabase project.
2. Copy the project URL and anon/public key into `.env.local` as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. Run `supabase-setup.sql` in Supabase SQL Editor.
4. In Supabase Authentication, create the owner user with `Akpgy10@gmail.com` and a strong password.
5. Disable public sign-ups. Only the owner account should be created; the SQL policies restrict reading and managing enquiries to that email.
6. Visit `/admin` and sign in with the owner account.

Never put a Supabase service-role key in browser code. This project does not require one.

## Email notifications (Resend)
1. Create a Resend account and verify a sending domain for production.
2. Put the Resend API key in the server-only `RESEND_API_KEY` variable in `.env.local`.
3. Set `ENQUIRY_NOTIFICATION_EMAIL=Akpgy10@gmail.com`.
4. Update the sender in `app/api/notify/route.ts` from `onboarding@resend.dev` to an address on your verified domain.

The notification route is a starter integration. Before a public launch, add a CAPTCHA/Turnstile check and persistent rate limiting to prevent automated form abuse. Configure Resend's sender domain and test email delivery before announcing the site.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository into Vercel.
3. Add the same environment variables in Vercel Project Settings → Environment Variables.
4. Deploy, then test `/`, `/admin`, an enquiry submission, Supabase row creation, and email delivery.
5. Replace `metadataBase` in `app/layout.tsx` with the final domain.

## Personalization notes
- Portrait: `public/images/arun-portrait.png`
- Logo: `public/images/the-so-called-editor-logo.webp` (original supplied colours retained)
- Contact links and displayed social profiles are configured in `app/page.tsx`.
- Real portfolio projects are intentionally not included; the work section says “Projects Coming Soon”.

## Current limitations
- This is a generated project starter, not a deployed website. Supabase and Resend require your own account setup and credentials.
- No reference-file upload is included in this first testing build.
- The email notification call runs after successful database insertion; verify delivery with a real test submission after configuring Resend.
