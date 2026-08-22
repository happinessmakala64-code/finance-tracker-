# Finance Tracker — Malawi 🇲🇼

A complete, pay-to-own **Finance Tracking & Management Web Application** for Malawi.
Built with **HTML5, CSS3, Vanilla JavaScript, Node.js, Express.js and JSON file storage** — no
React, no build tooling, no database required. The frontend and backend run together as
**one Node.js web service**, so it deploys to Render as a single app and customers only need
the public Render URL.

Default currency: **MWK** (Malawian Kwacha).

---

## Pricing (pay-to-own)

| Option | Cost | Total | Result |
|--------|------|-------|--------|
| **A — Monthly instalments** | MWK 7,000 × 5 months | MWK 35,000 | Permanent ownership after payment 5/5 |
| **B — Pay once** | MWK 35,000 (one time) | MWK 35,000 | Immediate permanent ownership |

Customers pay externally via **Airtel Money**, **TNM Mpamba** or **bank transfer**, then upload
proof of payment. An administrator verifies the proof before access is unlocked. The system
never connects directly to any mobile-money or bank account.

---

## Features

- **Pay-to-own access control** — UNPAID → PAYMENT PENDING → INSTALLMENT → OWNED states.
- **Finance tracker** — dashboard, income/expense, transaction history, categories + custom
  categories, budgets, savings goals, debt tracking, recurring income/expenses, cash flow,
  profit/loss, reports, weekly/monthly/yearly summaries, search, filtering, CSV export and
  printable reports with charts.
- **Accounts & wallets** — Cash, Bank, Airtel Money, TNM Mpamba, Savings, Business, Other, with
  balances, transfers, overall balance, income and expenses.
- **Proof-of-payment system** — validated file uploads (screenshots, receipts, bank slips).
- **Admin dashboard** — customers, payments (approve/reject), revenue, instalment progress,
  suspend/restore accounts, extend access, transaction statistics.
- **Security** — bcrypt password hashing, signed sessions, role-based access, protected admin
  routes, input validation, file-size/type limits and safe filenames.
- **Responsive** — works on phones, tablets, laptops and desktops.

---

## Project structure

```text
finance-tracker/
├── server.js
├── package.json
├── package-lock.json
├── start.bat
├── README.md
├── .env.example
├── .gitignore
├── data/                 # JSON storage (users, transactions, accounts, ...)
├── uploads/              # uploaded proof files (gitignored except .gitkeep)
├── public/               # frontend served by the same Node.js process
│   ├── index.html  login.html  register.html  dashboard.html  ...
│   ├── css/   js/   images/
├── routes/               # Express routers
├── controllers/          # request handlers / business logic
└── utils/                # storage layer, auth, helpers, uploads, ownership rules
```

---

## Local installation (Windows)

### Option 1 — one click

Double-click **`start.bat`**. It checks that Node.js is installed, runs `npm install` if
dependencies are missing, starts the server and opens the browser.

### Option 2 — terminal

```bash
npm install
npm start
```

Open **http://localhost:3000**.

> `npm start` runs `node server.js`. There is no build step for the vanilla-JS frontend —
> Express serves `public/` directly.

---

## Default administrator account

The first time the server starts it automatically creates an administrator using the
environment variables:

| Variable | Default |
|----------|---------|
| `ADMIN_EMAIL` | `admin@finance.mw` |
| `ADMIN_PASSWORD` | `admin123` |

> **Change these immediately** in your `.env` (and in Render's environment variables).
> Passwords are stored **hashed** (bcrypt) — never in plain text.

---

## Environment variables

Create a `.env` file (copy `.env.example`):

```env
PORT=3000
SESSION_SECRET=replace_with_a_long_random_string
ADMIN_EMAIL=admin@finance.mw
ADMIN_PASSWORD=change_me_to_a_strong_password
```

On Render, `PORT` is provided automatically — the server reads `process.env.PORT || 3000`, so
you never hard-code the port.

---

## GitHub — commit the project

1. Create a new **private or public** repository on GitHub.
2. Copy the whole project folder into it (all files including `public/`, `routes/`,
   `controllers/`, `utils/` and `data/`).
3. Initialise and commit:

   ```bash
   git init
   git add .
   git commit -m "Finance Tracker Malawi - initial version"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/finance-tracker.git
   git push -u origin main
   ```

4. **Verify** in the GitHub web UI that `public/`, `routes/`, `controllers/`, `utils/` and
   `data/` are actually visible. The `.gitignore` only excludes `node_modules/`, `.env` and
   uploaded proof files — it never excludes source code.

---

## Deploy on Render (one web service)

1. Go to [render.com](https://render.com) and create an account.
2. Click **New → Web Service**.
3. Connect your GitHub account and select this repository.
4. Configure the service:

   | Setting | Value |
   |---------|-------|
   | Environment | Node |
   | Build Command | `npm install` |
   | Start Command | `npm start` |

5. Add environment variables (Environment → Environment Variables):

   ```text
   SESSION_SECRET = a long random string
   ADMIN_EMAIL = admin@finance.mw
   ADMIN_PASSWORD = a strong password
   ```

6. Choose the **Free** instance type.
7. Click **Create Web Service** and wait for the deploy to finish.
8. Open the generated URL (e.g. `https://your-app.onrender.com`). The website loads
   immediately — no separate frontend or backend URL is needed.

The server exposes:

- `/` → `public/index.html`
- `GET /api/health` → `{ "status": "ok" }`
- All REST endpoints under `/api/*`

---

## Important note on JSON storage

This initial version stores data in JSON files inside `data/` and uploaded proofs in `uploads/`.
This is simple and portable, but **Render's free-tier filesystem is ephemeral** — it may be
reset on restarts/redeploys. The storage layer is deliberately modular (see `utils/store.js`):
every read/write goes through a small set of functions, so you can later swap JSON files for a
persistent database (PostgreSQL, MongoDB, etc.) **without changing the frontend or routes**.

---

## REST API (summary)

- `POST /api/auth/register` · `POST /api/auth/login` · `POST /api/auth/logout` · `GET/PUT /api/auth/me`
- `GET/POST /api/transactions` · `GET/PUT/DELETE /api/transactions/:id` · `GET /api/transactions/export.csv`
- `GET/POST /api/accounts` · `POST /api/accounts/transfer`
- `GET/POST /api/budgets` · `PUT/DELETE /api/budgets/:id` · `POST /api/budgets/:id/fund`
- `GET /api/payments` · `POST /api/payments/initiate` · `POST /api/payments/:id/proof`
- `GET /api/subscriptions/me`
- `GET /api/reports/summary` · `GET /api/reports/trend` · `GET /api/reports/cashflow`
- Admin: `GET /api/admin/stats|payments|customers|transactions` and
  `POST /api/admin/payments/:id/approve|reject`, `POST /api/admin/customers/:id/suspend|restore|extend`

---

## Licence

Provided as a complete commercial application. Set your own licence before redistribution.
