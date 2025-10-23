# HS Backend (NestJS + Prisma)

This is a scaffolded backend for the admin dashboard using NestJS, Prisma, and PostgreSQL.

Quick start

1. Copy `.env.example` to `.env` and set `DATABASE_URL` and `PORT`.
2. Install dependencies:

```powershell
cd backend
npm install
```

3. Generate Prisma client and run migrations (create the DB first):

```powershell
npm run prisma:generate
npm run prisma:migrate
```

4. Start dev server:

```powershell
npm run start:dev
```

Endpoints

- /doctors - CRUD doctors
- /staff - register/login and manage staff
- /appointments - create/list appointments
- /payments - create/list payments

This is a starting point. Fill in validations, auth, and more analytics endpoints as needed.
