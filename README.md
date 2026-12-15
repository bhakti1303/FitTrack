# FitTrack

A fitness goal planner built with React. Set a goal (weight loss, weight gain or maintain), get a personalised weekly workout and diet plan, and track your daily water, meals, weight progress and reminders.

## Features
- Sign up / log in (data stored in the browser's localStorage)
- Dashboard with daily water and calorie tracking, plus a motivational quote
- Goal input with BMR / TDEE / target-calorie calculation
- Weekly workout plan and a time-wise daily diet plan
- Progress page to log weight entries
- Reminders with an alarm sound
- Newsletter sign-up form with validation

## Tech stack
React 19, Vite, Bootstrap 5, Axios

## Getting started
```bash
npm install
npm run dev
```

## Scripts
| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run the unit and UI tests (Vitest + React Testing Library) |
| `npm run lint` | Run ESLint |

## Environment variables
Copy `.env.example` to `.env` and adjust if needed.

| Variable | Default | Purpose |
|---|---|---|
| `VITE_WATER_GOAL_ML` | `3000` | Daily water goal shown on the dashboard |

## Performance
- `React.memo` on the dashboard forms to avoid unnecessary re-renders
- Route-level lazy loading (`React.lazy` + `Suspense`) for code splitting

## Deployment
Build command: `npm run build`  |  Output directory: `dist`

Live demo: fit-track-fresh-fitness.netlify.app