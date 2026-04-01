# Customer reward points (React)

Small React app that loads transactions from a static JSON file (simulated API), applies tiered reward rules, and shows points **per customer**, **per month** (within the selected year), and a **filtered total**.

## Data

Transactions live in [`public/data/transactions.json`](public/data/transactions.json). Each item should include `id`, `customerId`, `customerName`, `date` (ISO `YYYY-MM-DD`), and `amount`.

## Filters

- **Year** — derived from transaction dates (newest first).
- **Month** — months that have data in the selected year (newest first), plus **All months**.
- **Customer** — all customers in the dataset, plus **All customers**.

## Scripts

```bash
npm install
npm run dev      # dev server
npm run build    # production build
npm run preview  # preview production build
npm test         # Vitest (watch)
npm run test:run # Vitest single run
```

## Stack

- React (JavaScript, no TypeScript, no Redux)
- Vite
- PropTypes on presentational components
- Vitest for unit tests

## Push to GitHub

Use a repository rooted in **this project folder** (not your drive root):

1. `git init` (if you have not already)
2. `git add .` and `git commit -m "Initial commit: reward points dashboard"`
3. Create a new empty repository on GitHub.
4. `git remote add origin https://github.com/<you>/<repo>.git`
5. `git branch -M main` (optional)
6. `git push -u origin main`

Ensure `.gitignore` excludes `node_modules` and `dist` before committing.
