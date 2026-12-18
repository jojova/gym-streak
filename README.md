# GymStreak

A workout tracking web application for logging gym sessions, managing routines, and tracking training streaks. Built as a React + TypeScript single-page application backed by Supabase (Auth and PostgreSQL) with Dexie (IndexedDB) local database definitions.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, React Router, Tailwind CSS v4, shadcn/ui (Radix UI), Zustand, Dexie, Lucide Icons, Sonner
- **Backend:** Supabase (Authentication, PostgreSQL)

## Core Features

- **Dashboard & Streak Tracking:** Displays current workout streaks, weekly session counts, a workout calendar, recent sessions, and a suggested next routine day.
- **Live Session Logging:** Log sets with reps and weight, add sets during a workout, and use the built-in 90-second rest timer between sets.
- **Routine Templates:** Browse workout routine templates, copy them to your personal routines, and start sessions directly from any routine day.
- **Exercise Library:** Searchable exercise catalog with category filtering across muscle groups.

## Screenshots

| Landing | Routines |
| --- | --- |
| ![Landing](docs/screenshots/landing.png) | ![Routines](docs/screenshots/routines.png) |
| **Dashboard** | **Workout Calendar** |
| ![Dashboard](docs/screenshots/dashboard.png) | ![Workout Calendar](docs/screenshots/calendar.png) |

## Project Structure

```text
├── public/               # Static assets
├── src/
│   ├── components/       # Shared layout, providers, and UI primitives
│   ├── features/         # Domain modules (dashboard, exercises, routine, session)
│   ├── hooks/            # Shared hooks for auth, routines, and queries
│   ├── lib/              # Supabase client and Dexie IndexedDB setup
│   ├── pages/            # Route-level pages (Dashboard, Routines, Session, Exercises, Login)
│   ├── store/            # Zustand stores (auth, theme)
│   └── types/            # Database and generated Supabase types
└── supabase/             # SQL schema, seed data, routine templates, and email templates
```

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Create a `.env.local` file in the project root with your Supabase credentials (required on startup):

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. Start the development server:

```bash
npm run dev
```
