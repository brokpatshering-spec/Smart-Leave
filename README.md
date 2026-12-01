# Smart Leave — React + Express + Neon + SMTP

One repository, two workspaces. The React page components and original stylesheet are retained. Express serves the compiled React app and the API from one origin. Email is sent over SMTP.

## Local setup (Node 22)
1. Copy `backend/.env.example` to `backend/.env`. Reuse the DATABASE_URL from your private configuration, or copy the pooled connection string for role `smart_leave_app` from Neon project `smart-leave` (database `neondb`, production branch). Never commit credentials. Set a strong SSO password and a random PASS_SECRET (at least 32 characters). Keep any existing PASS_SECRET if issued passes must remain valid. An existing SSO account is not overwritten by startup; use reset if needed.
2. Create an account with an SMTP provider that accepts port 2525 (for example SMTP2GO), verify a sender and create an SMTP user. Fill SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM and SMTP_FROM_NAME in backend/.env. Do not expose these in frontend variables. Free Render web services block ports 25, 465 and 587, so Gmail SMTP does not work there.
3. From the main folder run `npm install`, `npm run build`, `npm start`. Open http://localhost:4000 and /api/health. The existing Neon tables are provisioned; do not rerun schema.sql with the limited role. For a fresh database run schema.sql with the database owner first.
4. For development run `npm start` and in a second terminal `npm run dev`; Vite proxies /api to port 4000. Live mode is default; explicitly setting VITE_API_MODE=demo in frontend/.env enables a local-only preview in Vite dev mode, never in production builds.

## Render
Push the main folder contents (not .env) to a private GitHub repository. Create a free Node web service with repository root as root directory, build `npm install --include=dev && npm run build`, start `npm start`, health `/api/health`. Or use the included render.yaml Blueprint. Set DATABASE_URL, SSO_EMAIL, SSO_PASSWORD, PASS_SECRET, SMTP_HOST, SMTP_PORT=2525, SMTP_USER, SMTP_PASS, SMTP_FROM, SMTP_FROM_NAME, NODE_ENV=production and NODE_VERSION=22.16.0 in Render. Do not copy localhost PUBLIC_URL into Render; RENDER_EXTERNAL_URL is used automatically. Keep the same signing secret across deploys. Render free instances may sleep, delaying first scans; plan a manual gate fallback.

## API mapping
Public login/register/reset: /api/login, /api/register, /api/verify-registration, /api/forgot, /api/reset. Session and dashboard reads: /api/session and /api/state. Student forms, revisions, profile, SSO decisions, return confirmation, proof upload/review, schedules and preferences: /api/sync. Restriction: /api/restriction. QR generation: /api/pass/:id; public live verification: /verify/:id/:sig. Reports, calendars and records derive from authenticated state. The public homepage lists students currently on approved leave (name, type, departure and return only), visible to anyone without login. Proof is stored in PostgreSQL JSON, limited to 1 MB per upload, suitable only for a small pilot; use dedicated private file storage and normalized tables for larger rollout. Gate verification is read-only, not gate attendance recording. SSO verifies return; students may then upload proof. QR must be checked against physical student ID. Normal restrictions block new normal requests and approvals, not already approved passes.

## Acceptance checks before real use
- Register with matching GCIT RUB email, receive code, verify, login; reject wrong OTP and wrong portal. Reset password by email, verify old sessions revoked.
- Submit normal leave; scan pending QR; approve as SSO; scan same QR and check Bhutan timestamp and allowed window. Reject another request. Check expiry and returned state. Check invalid signature.
- Turn on Event mode (SSO Settings), confirm normal leave is blocked and emergency leave is approved. Turn it off, turn on Auto approval and confirm a student request is approved immediately; turn it off again. Verify return and upload PDF/JPEG/PNG proof; review as SSO. Try accessing another student's data and staff operations as student.
- Verify email notifications and health on Render, test two separate devices. Email notifications are best-effort, not guaranteed queued delivery. Do not use real student data until security, privacy and availability review.

## Verification limitations
Neon connector confirmed existing five tables and application-role access. Backend syntax and JSX transpilation checked locally; npm registry DNS blocked dependency installation, so full Vite build, browser tests, actual Express-to-Neon connectivity and email delivery are not verified here. No deployment was initiated.
