# Day 10 · Task 2 — Hospital Appointment Booking (Aesthetic CSS Micro-Effects)

Production-ready **Hospital Appointment Studio** featuring shimmer skeleton loading transitions, custom animated toast panels, and modular CSS micro-interactions.

## Run in One Command
```bash
npm start
```
Then open `http://localhost:3001`.

## Measured Performance
- **Test Suite (`npm test`, 4 tests):** `651.22 ms`
- **Toast Validation Benchmark (1,000 iterations):** `0.29 ms`

## Features
- Shimmer skeleton loading, card hover lift, tactile button press, and animated toast panel
- Externalized settings in `config.json` and `.env.example`
- Edge-case unit tests (`empty`, `very large`, `wrong-type`)
- GitHub Actions CI (`.github/workflows/ci.yml`) running `npm test` on every push
