# TasteHub — Training Plan

This project has three parts:

- **web/** — the customer-facing restaurant website (already designed, just needs a Vite build — no student work here for now)
- **admin-ui/** — the admin panel, scaffolded with Vite + vanilla JS + Bootstrap 5
- **backend/** — the REST API, scaffolded with Express + Prisma + SQLite

Two students will build the admin-ui + backend features together, split by feature. Each student owns their feature **end-to-end**: database model, API routes, and the admin-ui pages/screens that call them.

## Architecture

```
admin-ui (browser, Vite dev server :5173)
   │  fetch() calls, JWT in Authorization header
   ▼
backend (Express API, :4000)
   │  Prisma Client
   ▼
SQLite database (backend/prisma/dev.db)
```

Shared conventions already scaffolded — reuse these, don't reinvent them:
- `admin-ui/src/js/api.js` — fetch wrapper; use `api.get/post/put/del(path)` for all backend calls
- `admin-ui/src/js/auth.js` — `requireAuthOrRedirect()` / `logout()` for page guards
- `backend/src/middleware/auth.middleware.js` — `requireAuth` middleware to protect routes
- `backend/src/lib/prisma.js` — shared Prisma client instance

## API contract

Base URL: `http://localhost:4000/api`

| Method | Path                          | Owner     | Status  |
|--------|-------------------------------|-----------|---------|
| GET    | `/health`                     | —         | done (example) |
| GET    | `/menu/categories`             | Student A | done (example) |
| POST   | `/menu/categories`             | Student A | TODO |
| PUT    | `/menu/categories/:id`         | Student A | TODO |
| DELETE | `/menu/categories/:id`         | Student A | TODO |
| GET    | `/menu/items`                  | Student A | TODO |
| POST   | `/menu/items`                  | Student A | TODO |
| PUT    | `/menu/items/:id`               | Student A | TODO |
| DELETE | `/menu/items/:id`               | Student A | TODO |
| POST   | `/auth/login`                  | Student A | TODO |
| GET    | `/orders`                      | Student B | TODO |
| GET    | `/orders/:id`                   | Student B | TODO |
| PUT    | `/orders/:id/status`            | Student B | TODO |
| GET    | `/orders/stats/dashboard`       | Student B | TODO |

## Student A — Auth & Menu Management

**Goal:** admin can log in, and manage categories + menu items.

Backend (`backend/src/routes/auth.routes.js`, `menu.routes.js`):
- [ ] `POST /api/auth/login` — verify email/password against `User` table (bcrypt), sign JWT (`jsonwebtoken`, `process.env.JWT_SECRET`), return `{ token, user }`
- [ ] Write a small seed script (or a dev-only `POST /api/auth/seed-admin`) to create the first admin user, since there's no signup flow
- [ ] `POST/PUT/DELETE /api/menu/categories(/:id)` — protect with `requireAuth`
- [ ] `GET/POST/PUT/DELETE /api/menu/items(/:id)` — protect mutations with `requireAuth`, support `?categoryId=` filter on GET

Admin-ui (`admin-ui/src/pages/login.*`, `menu.*`):
- [ ] Login page already calls `POST /api/auth/login` — verify it works once the backend route exists
- [ ] Build category create/rename/delete UI in `menu.html`/`menu.js`
- [ ] List menu items in the `#item-table`, with an availability toggle
- [ ] Build a form (modal or inline) to create/edit/delete a menu item

**Acceptance criteria:** From the admin panel, you can log in, create a category, add a menu item to it, edit its price/availability, and delete it — all without touching devtools.

## Student B — Orders & Dashboard

**Goal:** admin can see incoming orders, update their status, and see basic stats.

Backend (`backend/src/routes/orders.routes.js`):
- [ ] `GET /api/orders` — list orders (support `?status=` filter), protected with `requireAuth`
- [ ] `GET /api/orders/:id` — order detail including its `OrderItem`s + `MenuItem` info
- [ ] `PUT /api/orders/:id/status` — update status (`pending` → `preparing` → `out_for_delivery` → `delivered`, or `cancelled`)
- [ ] `GET /api/orders/stats/dashboard` — today's order count, today's revenue, top 5 selling items
- [ ] Write a small seed script to create a few sample orders for testing (there's no customer-facing order flow yet, so orders must be seeded manually)

Admin-ui (`admin-ui/src/pages/orders.*`, `dashboard.*`):
- [ ] Render orders into `#order-table`, with a status `<select>` per row wired to `PUT /api/orders/:id/status`
- [ ] Add a status filter control
- [ ] Render dashboard stats into `#stats` on `dashboard.html`

**Acceptance criteria:** From the admin panel, you can see a list of seeded orders, change an order's status, and see the dashboard update its stats accordingly.

## Working conventions

- **Branches:** `feature/<student-name>-<short-desc>`, e.g. `feature/asha-menu-crud`
- **Commits:** small, one logical change each; message describes *what* changed
- **Before opening a PR:** `npm run build` must pass in any app you touched
- **Code review:** the other student reviews your PR before merge — read their code, you'll be reusing patterns from each other's routes/pages later

## Suggested milestones

| Week | Student A                              | Student B                              |
|------|-----------------------------------------|------------------------------------------|
| 1    | Auth (login + seed admin), category CRUD API | Orders list/detail API, seed script     |
| 2    | Menu item CRUD API, wire up menu.html   | Order status update API, dashboard stats API |
| 3    | Wire up menu.html forms fully, polish   | Wire up orders.html + dashboard.html, polish |
| 4    | Integration testing across both features, bug fixes, demo prep | Integration testing across both features, bug fixes, demo prep |
