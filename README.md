# FinTrack — Personal Finance Management

A clean-architecture, server-side rendered personal finance application built specifically for performance, type safety, and Termux (ARM64) compatibility.

## Tech Stack
- **Backend:** Node.js, Fastify, TypeScript
- **Frontend:** EJS (Server-Side Rendering), CSS Vanilla
- **Database:** PostgreSQL (with `pg` driver, no ORM)
- **Deployment target:** Termux/Linux ARM64

## Core Financial Philosophy
FinTrack goes beyond simple CRUD transactions. It tracks:
1. **Actual Balance:** Total Income - Total Expense
2. **Allocated Money:** Funds locked for Fixed Costs, Savings, Emergency Funds, and Goals.
3. **Available Balance:** The flexible spending money remaining after all allocations.

## Installation & Running Locally
1. Clone repository & install dependencies: `npm install`
2. Setup environment variables (`.env`).
3. Run Database Migrations: `npm run migrate`
4. Start development server: `npm run dev`

## Testing & Build
```bash
npm test
npm run typecheck
npm run build
