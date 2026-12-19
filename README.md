# مكتبة الإيمان — Eman Bookstore

A small online bookstore for selling books: browse and search books, view book
details, add books to the cart, check out, pay online (Stripe) or cash on
delivery, and track your orders. Admins manage the book catalog through the API.

## Tech Stack

- **Monorepo:** pnpm workspaces + Turborepo
- **Client:** Next.js (React, Tailwind CSS, Zustand) — `apps/client`, port **3000**
- **Server:** Express 5 + TypeScript — `apps/server`, port **5000**
- **Database:** PostgreSQL (Docker, container `eman-db`) with Drizzle ORM
- **Auth:** Better Auth (email/password, admin role)
- **Payments:** Stripe (checkout + webhook) and cash on delivery
- **Shared types:** `packages/types`

## Tools Used in This Project

| Tool | Used for |
| --- | --- |
| Git | Version control |
| GitHub | Hosting the repository |
| Jira | Project / task management — [EMAN project](https://fci2027.atlassian.net/jira/software/projects/EMAN/summary) |
| Diagrams | Use case, activity, class and system architecture diagrams |
| Microsoft Visio | Sequence diagram (Place Order) |
| ARIS | EPC diagram (admin book management) |
| Bizagi | BPMN book-purchase process model |
| Postman | Testing the REST API endpoints |

## Run Locally

Requirements: Node.js >= 24, pnpm, Docker.

```bash
# 1. Install dependencies
pnpm install

# 2. Create env files from the examples and fill in the values
cp apps/server/.env.example apps/server/.env
cp apps/client/.env.example apps/client/.env
```

`apps/server/.env` needs at least: `DATABASE_URL`, `POSTGRES_USER`,
`POSTGRES_PASSWORD`, `POSTGRES_DB`, `BETTER_AUTH_SECRET`,
`BETTER_AUTH_URL=http://localhost:5000`, `CLIENT_URL=http://localhost:3000`
(Stripe keys are optional for local testing without online payment).
`apps/client/.env` needs `NEXT_PUBLIC_API_URL=http://localhost:5000`.

```bash
# 3. Start PostgreSQL (Docker)
pnpm db:up

# 4. Create the database tables
pnpm --filter server db:migrate

# 5. Seed categories and sample books (prints the category IDs)
pnpm --filter server db:seed

# 6. Run client + server together
pnpm dev
```

- Client: http://localhost:3000
- API: http://localhost:5000/api (health check: `GET http://localhost:5000/api/health`)

To make yourself admin (needed to create/update/delete books): sign up in the
client, then run `SEED_ADMIN_EMAIL=your@email.com pnpm --filter server db:seed`,
then sign in again.

## API Endpoints (Books CRUD)

Base URL: `http://localhost:5000`. Write operations (POST/PUT/PATCH/DELETE)
require an admin session cookie; GET is public.

| Method | Endpoint | Description | Auth | Success |
| --- | --- | --- | --- | --- |
| POST | `/api/books` | Create a book | Admin | 201 |
| GET | `/api/books/:bookId` | Get one book | Public | 200 |
| PUT | `/api/books/:bookId` | Replace a book (full update) | Admin | 200 |
| PATCH | `/api/books/:bookId` | Update part of a book | Admin | 200 |
| DELETE | `/api/books/:bookId` | Delete a book | Admin | 200 |

Also available: `GET /api/books` (list with `q`, `categoryId`, `page`, `limit`),
`GET /api/categories`, `GET/POST /api/orders`, `GET /api/orders/:id`,
`POST /api/orders/:id/cancel`, `GET /api/health`, Better Auth at `/api/auth/*`.

Ready-to-import Postman collection and copy-paste request details:
[docs/postman](docs/postman/README.md).

## Project Documents

- Diagrams: [docs/diagrams](docs/diagrams/README.md)
  - [Use Case](docs/diagrams/use-case-diagram.svg) ·
    [Activity](docs/diagrams/activity-diagram.svg) ·
    [Class](docs/diagrams/class-diagram.svg) ·
    [System Architecture](docs/diagrams/system-architecture-diagram.svg) ·
    [Sequence Diagram — Microsoft Visio](docs/diagrams/sequence-diagram.vsdx)
    ([PNG](docs/diagrams/sequence-diagram.png))
- ARIS EPC diagram (admin book management):
  [docs/aris/aris-epc-admin-book-management.png](docs/aris/aris-epc-admin-book-management.png)
- Bizagi BPMN process: [docs/bizagi](docs/bizagi/README.md)
- Postman collection: [docs/postman](docs/postman/README.md)
- Jira project: [Eman Bookstore (EMAN)](https://fci2027.atlassian.net/jira/software/projects/EMAN/summary) · [Board](https://fci2027.atlassian.net/jira/software/projects/EMAN/boards/34)
