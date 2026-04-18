# Accounting Coding Lab (MVP)

Accounting Coding Lab is a launch-ready MVP SaaS that teaches coding through **real Accounts Payable operations**, not generic coding exercises.

## Tech Stack
- Next.js App Router + TypeScript
- Tailwind CSS dark SaaS UI
- Supabase scaffolding (auth + Postgres)
- Stripe scaffolding (plans + checkout/webhook placeholders)
- Vercel-ready project structure

## Product Scope Delivered
- Public marketing pages: Home, Features, Pricing, About, Contact, Login, Sign Up
- Protected AP learning app shell with sidebar/header
- AP dashboard with KPI cards, recent activity, status-focused training context
- Modules, module detail, lesson, exercise/quiz/results placeholders
- Progress, Assessments, Certificates, Billing, Settings, Admin, Team structures
- Database schema + seed SQL for core SaaS entities

## Local Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env template:
   ```bash
   cp .env.example .env.local
   ```
3. Run dev server:
   ```bash
   npm run dev
   ```
4. (Optional) apply Supabase SQL in `supabase/migrations/20260418_init.sql` and seed with `supabase/seed/seed.sql`.

## Architecture Summary
- `app/`: App Router routes for marketing, dashboard, and API endpoints.
- `components/layout`: reusable SaaS shell (sidebar, sticky header, app shell).
- `components/ui`: shared building blocks (buttons, badges, progress, KPI cards).
- `lib/data`: AP-focused modules and scenario seeds.
- `lib/supabase` and `lib/stripe`: provider scaffolding.
- `middleware.ts`: protected route gate using session cookie check.
- `supabase/`: SQL schema and seed data.

## Next Build Priorities
1. Replace placeholder auth forms with server actions + Supabase sign-in/up/reset flows.
2. Implement RLS policies and typed DB client codegen.
3. Add real quiz engine with question bank + attempt persistence.
4. Add Stripe checkout session creation and billing portal integration.
5. Add admin CRUD for modules/lessons and organization team reporting.

## Launch Checklist
- [ ] Configure production Supabase project and enable RLS.
- [ ] Add Stripe products/prices and webhook secret.
- [ ] Enable analytics and error tracking.
- [ ] Add transactional email for onboarding and password reset.
- [ ] QA mobile responsive behavior and keyboard accessibility.
- [ ] Populate additional AP scenario lessons and practical labs.
- [ ] Deploy to Vercel with environment variables.

## Vercel Deployment
The app is Vercel-ready. Connect repo, set env vars from `.env.example`, and deploy.
