# Vouch

**Escrow for deals between strangers.** The buyer's money is held by Vouch until they confirm the item arrived, so neither side has to go first.

**[Live demo →](https://united-bank-five.vercel.app)**

> **This is a portfolio demo.** Payments run in **Stripe test mode**. No real money moves and no card is ever charged. Use test card `4242 4242 4242 4242` with any future date and any CVC.

<p align="center">
  <img src="frontend/public/hero-escrow.svg" alt="The buyer pays into Vouch escrow, the seller ships, the buyer confirms, and the money is released to the seller" width="640">
</p>

---

## The problem

Buying a second-hand laptop from a stranger online has one awkward moment: someone has to go first.

- The seller says *"I'll ship when I see the money."*
- The buyer says *"I'll pay when I see the goods."*

Vouch sits in the middle. The buyer pays into escrow, the seller ships knowing the money is there, and the money is only released when the buyer confirms delivery. If something goes wrong, every exit path is defined in advance.

## How a deal works

| | Step | What happens |
|---|---|---|
| 1 | **Create** | The seller sets the price and delivery method and gets a share link. |
| 2 | **Pay** | Whoever opens the link and pays becomes the buyer. The money moves into a separate escrow account. |
| 3 | **Ship** | The seller marks it shipped and can add a tracking number. Both sides see the timeline update. |
| 4 | **Release** | The buyer confirms delivery and the money moves to the seller's account. |

<p align="center">
  <img src="frontend/public/screenshots/step-3.webp" alt="Seller's view of a funded deal, with Mark as shipped" width="820">
</p>

### When things go wrong

| Exit | When | Who | Result |
|---|---|---|---|
| Cancel | Before payment | Either side | Deal closes. No money moved. |
| Refund | After payment, before shipping | Either side | Money goes back to the buyer. |
| Cancel request | After shipping | Buyer asks, seller decides | Refund if the seller accepts. |
| Dispute | After shipping, or on timeout | Buyer or the system | The deal freezes until an admin decides. |

Timers make sure nothing sits forever: unpaid deals expire, unshipped deals refund the buyer automatically, and delivered deals release to the seller if the buyer never responds.

---

## Engineering decisions

The interesting part of an escrow app is not the screens. It's making sure money moves exactly once, only when it should, even when two people click at the same time.

### A deal can only move along allowed paths
Every action is a row in one transition table (`backend/src/services/dealService.js`): which statuses it can start from, which role may perform it, the status it ends in, and which money movement it triggers. A seller can't "confirm delivery", and nobody can refund a deal that was already released. The database also restricts `status` to the known values with a `CHECK` constraint.

### Two people acting at once
When the buyer clicks *Confirm* while the timer job tries to *auto-refund*, only one can win. Each transition runs in a database transaction that locks the deal row first (`SELECT … FOR UPDATE`) and then re-checks the status. The second request sees the new status and gets a `409 The deal has changed`, instead of moving money a second time.

Account balances are locked the same way when money moves, always in the same order (by account ID), so two transfers can't deadlock each other. A `CHECK (balance >= 0)` constraint is the last line of defence against overdrawing.

### A retried request must not pay twice
Every money-moving request carries an `Idempotency-Key` header, generated once per user action in the browser. The server records the key with a hash of the request:

- **Same key, same request:** the saved response is returned and nothing runs again.
- **Same key, different request:** rejected with `422`.
- **Same key, still running:** `409`, so a double-click can't start a second payment.

### Three roles, one deal
Buyer, seller and admin each see the same deal page with different actions. The role is worked out on the server from who is asking, never sent by the browser. Someone who isn't part of a deal gets `404`, not `403`, so deal IDs can't be probed.

### A history of every move
Each transition writes a row to `deal_events`: who acted (buyer, seller, system or admin), the status before and after, and when. That's the timeline on the deal page, and it's what an admin reads before deciding a dispute.

### Trade-offs I made
- **Timers run in the API process** (a one-minute interval) instead of a separate queue. That's simple and enough for a demo, but it only runs while the server is awake. A production version would use a scheduled worker.
- **Deals are capped at $2,000**, enforced by the database, to keep the demo sensible.
- **Withdrawals are asynchronous.** A withdrawal is recorded first (`PROCESSING`), then a reconciler confirms it with Stripe, so a slow Stripe call never leaves balances half-updated.
- **The audit trail is append-only by convention.** The application only ever inserts into `deal_events`. The database doesn't yet block updates or deletes on that table.

---

## Stack

- **Frontend:** React 19 + Vite, Tailwind CSS 4, TanStack Query. Hosted on Vercel.
- **Backend:** Node.js + Express 5, Zod validation. Hosted on Render.
- **Database:** PostgreSQL on Neon, with SQL migrations (`node-pg-migrate`).
- **Auth:** Clerk.
- **Payments:** Stripe (test mode). Card deposits, and Connect for withdrawals to a linked bank.
- **Tests:** Jest + Supertest, run in GitHub Actions on every push and pull request.

## Run it locally

You'll need Node 24, a PostgreSQL database, and test-mode keys for Clerk and Stripe.

```bash
git clone https://github.com/SOEYANNAING5101/united_bank.git
cd united_bank
```

**Backend**

```bash
cd backend
npm install
# create backend/.env (see below)
npm run migrate up
npm run dev
```

```env
DATABASE_URL=postgres://...
ALLOWED_ORIGINS=http://localhost:5173
CLERK_WEBHOOK_SECRET=whsec_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
PORT=3000
```

**Frontend**

```bash
cd frontend
npm install
# create frontend/.env (see below)
npm run dev
```

```env
VITE_API_URL=http://localhost:3000
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
VITE_STRIPE_PUBLIC_KEY=pk_test_...
```

**Tests**

```bash
cd backend
npm test
```

## Project layout

```
backend/
  migrations/        SQL schema, one file per change
  src/services/      deal state machine, money movement, limits, withdrawals
  src/jobs/          deal timers, withdrawal reconciler
  src/middleware/    idempotency, rate limiting, validation, auth
  test/
frontend/
  src/pages/         one file per screen
  src/components/    UI pieces, grouped by feature
  src/hooks/         data fetching (TanStack Query)
```

## What's next

- An AI support assistant inside the app that answers questions about your own deals and opens a ticket for anything involving money or disputes.
- Moving the timer jobs to a scheduled worker.
- Database-level protection for the audit trail.

---

Built by [Soe Yan Naing](https://github.com/SOEYANNAING5101).
