# MedWeb: Medical Event Management System

A web app for running a medical event: attendees register and receive a QR pass by email, and staff check them in and manage the schedule from an admin dashboard.

## Features

- **Registration:** attendees sign up and get a unique QR code by email.
- **QR check-in:** staff scan passes with the device camera.
- **Admin dashboard:** event stats, registrations with date filters, and an activity log.
- **Admin accounts:** a Super Admin can add and remove other admins.
- **Talk schedule:** talks can be added, removed and announced by email.
- **Reminders:** a scheduled endpoint emails checked-in attendees 30, 15, 5 and 0 minutes before a talk.
- **Light and dark themes.**

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Database | PostgreSQL on Supabase, with Prisma |
| Authentication | JWT sessions in HTTP-only cookies (`jose`), passwords hashed with `bcryptjs` |
| Email and QR | Nodemailer, `qrcode`, `html5-qrcode` |
| Styling | CSS, Lucide icons |

## Project structure

```
prisma/schema.prisma    Attendee, Admin, Talk and ActivityLog models
prisma/seed.js          Creates the first Super Admin
src/app/page.tsx        Public registration page
src/app/admin/          Dashboard, scanner, talks, registrations, logs
src/app/api/            REST endpoints
src/lib/                Auth, Prisma client, activity logger
```

## Technical decisions

- **Session check in each admin endpoint.** Endpoints that change data verify the signed session on the server, so hiding a button in the UI is never the only protection.
- **No default secret.** Sign-in fails if `JWT_SECRET` is missing, instead of using a known value.
- **Activity log.** Admin actions are saved with the admin's name, so changes can be traced.

## Getting started

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file:

   ```env
   DATABASE_URL="your_postgresql_url"
   DIRECT_URL="your_direct_postgresql_url"
   JWT_SECRET="a_long_random_value"
   EMAIL_USER="your_gmail_address"
   EMAIL_PASS="your_gmail_app_password"
   ```

   You can generate a secret with `openssl rand -base64 48`.

3. Create the tables and the first admin:

   ```bash
   npx prisma db push
   ADMIN_EMAIL="you@example.com" ADMIN_PASSWORD="a_strong_password" npx prisma db seed
   ```

4. Start the app:

   ```bash
   npm run dev
   ```

   Open http://localhost:3000, or http://localhost:3000/admin/login for the dashboard.
