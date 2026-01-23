# Hono Auth Sample – Quick Start Guide 🚀

Kickstart your project instantly—this template includes all the essentials, fully preconfigured.

**Stack:**
- **Backend:** [Hono](https://hono.dev/)
- **Authentication:** [Better Auth](https://better-auth.dev/)
- **Database:** PostgreSQL

> 📄 Your API docs: [`/api/v1/docs`](http://localhost:3000/api/v1/docs)

---

## ⚡️ Prerequisites

- **Node.js** ≥ 25
- **pnpm** ≥ 9.0.0
- **PostgreSQL** (ensure it's running)

---

## 🛠️ Installation & Setup

```bash
# 1. Clone this repo
git clone <your-repo-url>
cd hono-auth-sample

# 2. Install all dependencies
pnpm install

# 3. Configure environment variables
cp apps/api/.env.example apps/api/.env
# ➜ Edit 'apps/api/.env' and update your PostgreSQL connection string

# 4. Set up the database
cd apps/api
pnpm db:migrate:dev
```

---

## 🔐 Environment Variables

Create a `.env` file inside `apps/api/`, or edit the example provided:

```env
# PostgreSQL connection string
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"

# API versioning (defaults to v1)
API_VERSION=v1

# Better Auth configuration
BETTER_AUTH_SECRET=your-secret-key
BETTER_AUTH_URL=http://localhost:3000
```
> See [Better Auth documentation](https://better-auth.dev/docs) for further configuration options.

---

## 📄 License

This project is licensed under the terms described in the [LICENSE](LICENSE) file.
