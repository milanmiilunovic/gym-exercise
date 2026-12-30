# Gym Exercises

![CI](https://github.com/milanmiilunovic/gym-exercise/actions/workflows/ci.yml/badge.svg)

A small Express app. The backend endpoint `/api/exercises` serves our own gym exercise data as JSON, and the page shows it with filters by muscle group.

**Live app:** https://gym-exercise-t7xi.onrender.com

## Endpoints
| Method | Path | Returns |
|---|---|---|
| GET | `/api/exercises` | all exercises, each with `total_reps` (sets x reps) |
| GET | `/api/exercises?muscle=legs` | exercises for one muscle group |
| GET | `/api/exercises/:id` | one exercise, or 404 |
| GET | `/health` | `{"status":"ok"}` |

## Run locally
```bash
npm install
npm start        # http://localhost:3000
npm test         # 5 tests with node:test
```

## Tests
- `test/exercises.test.js`: unit tests for `filterByMuscle`, `findById` and `totalReps` in `src/exercises.js`
- `test/api.test.js`: calls `/api/exercises?muscle=back` and checks the JSON

## CI and deploy
- `.github/workflows/ci.yml` runs `npm ci` and `npm test` on every push to `main`.
- Render deploys only after CI passes (Auto-Deploy: **After CI Checks Pass**).
- Red run that was not deployed: https://github.com/milanmiilunovic/gym-exercise/actions/runs/52773688396

## Secrets
None. The app uses its own data and needs no API keys. Render sets `PORT` itself.
