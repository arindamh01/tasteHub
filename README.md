# TasteHub- jakir 

A food delivery platform built as a training project: a customer-facing website, an admin panel, and a Node.js backend API.

## Repo layout

```
tasteHub/
  web/         customer-facing restaurant website (static HTML/CSS/JS, built with Vite)
  admin-ui/    admin panel for managing menu & orders (Vite + vanilla JS + Bootstrap 5)
  backend/     REST API (Express + Prisma + SQLite)
  PLAN.md      training plan & task assignments for students
```

See [PLAN.md](./PLAN.md) for the feature breakdown, API contract, and student assignments.

## Tech stack

| App        | Stack                                          |
|------------|-------------------------------------------------|
| web        | Static HTML/CSS/JS, Bootstrap 5, jQuery, Vite build |
| admin-ui   | Vite, vanilla JS, Bootstrap 5, Bootstrap Icons |
| backend    | Node.js, Express, Prisma ORM, SQLite           |

## Running locally

Each app is independent — run them in separate terminals.

### backend (http://localhost:4000)

```bash
cd backend
npm install
cp .env.example .env
npx prisma migrate dev
npm run dev
```

### admin-ui (http://localhost:5173)

```bash
cd admin-ui
npm install
cp .env.example .env
npm run dev
```

### web (http://localhost:5174 or next free port)

```bash
cd web
npm install
npm run dev
```

## Building for production

Each app has `npm run build`, which outputs a `dist/` folder (for `web` and `admin-ui`). The backend runs directly with `npm start`.
