# Hustler Job Platform

This repository contains the React and Vite frontend. The companion
`Job-Platform-Backend` repository contains the Express API, Better Auth,
and the integrations with Neon Postgres, Neon Object Storage, and Resend.

## Configuration

The frontend calls `/api` on its own origin and requires no build-time
environment variables. Vercel uses the rules in `vercel.json` to forward
`/api/auth/*` to the backend's `/api/auth/*` and other `/api/*` requests to
the corresponding backend route. Keep the auth rewrite first.

The backend's `.env.example` lists the settings consumed by Express and its
integrations. Supply credentials through the backend hosting environment.
Set `FRONTEND_URL` and `BETTER_AUTH_URL` to the same public HTTPS frontend
origin so session cookies and redirects use the browser-facing domain.

## Isolated hosted verification

Use a dedicated Vercel frontend and Render backend for migration testing.
Check both rewrite destinations before using the preview, since the repository
contains a fixed backend destination. Use an isolated Neon database with the
application and Better Auth tables, branch-scoped storage credentials, and
distinct image and private résumé buckets.

For Google sign-in, register the preview frontend origin followed by
`/api/auth/callback/google` as the OAuth redirect URI. For password recovery,
configure a verified Resend sender and confirm that the email link opens
`/reset-password` on that preview origin.

Run `npm run lint` and `npm run build` in the frontend repository for static
validation. Hosted acceptance tests cover real session cookies, OAuth, email
delivery, role-based API access, and upload, replacement, and retrieval of files.
