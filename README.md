# TaskFlow — Project & Todo Management Application

A modern, full-stack project and todo management application built with React, Express, and Prisma.

## 🖥️ Screenshots

The app features a sleek dark UI with glassmorphism effects, smooth animations, and responsive design.

## 🏗️ Architecture

```
todo-app/
├── client/                    # React + Vite + TypeScript
│   └── src/
│       ├── api/               # Axios client with interceptors
│       ├── components/        # Reusable UI components (Button, Input, Modal, Card, etc.)
│       │   ├── ui/            # Headless-style primitives
│       │   └── layout/        # AppLayout, Sidebar
│       ├── features/          # Feature-based modules
│       │   ├── auth/          # AuthContext, useAuth hook, Login/Signup pages
│       │   ├── projects/      # useProjects hook, ProjectCard, ProjectsPage
│       │   └── todos/         # useTodos hook, TodoItem, ProjectDetailPage
│       └── lib/               # Utility functions
└── server/                    # Node.js + Express + TypeScript
    ├── prisma/                # Schema + SQLite database
    └── src/
        ├── config/            # Environment config (Zod-validated)
        ├── middleware/        # Auth guard, error handler, validation
        ├── modules/           # Feature modules
        │   ├── auth/          # Controller → Service → Prisma
        │   ├── project/       # Controller → Service → Prisma
        │   └── todo/          # Controller → Service → Prisma
        ├── lib/               # Prisma client singleton
        └── types/             # Express type augmentations
```

## 🔑 Technical Decisions

### Why Prisma over raw SQL / Knex / TypeORM?
- **Type-safety**: Auto-generated TypeScript types from the schema — zero runtime type mismatches
- **Schema-as-documentation**: `schema.prisma` is a single source of truth for the data model
- **Migration tooling**: `prisma migrate dev` handles schema evolution cleanly
- **Developer experience**: IntelliSense for all queries, relations, and filters

### Why JWT in HTTP-only Cookies over localStorage?
- **XSS-resistant**: HTTP-only cookies cannot be accessed by JavaScript, preventing token theft via XSS
- **Automatic inclusion**: Browser automatically sends cookies with every request — no manual `Authorization` header management
- **Secure defaults**: `sameSite: 'lax'` prevents CSRF for most use cases
- **Simplified client code**: No token storage/refresh logic needed on the frontend

### Why Zod over Joi / Yup / class-validator?
- **TypeScript-first**: `z.infer<typeof schema>` generates types directly from validation schemas — single source of truth
- **Composable**: Schemas can be combined, extended, and transformed functionally
- **Lightweight**: ~13KB vs Joi's ~150KB
- **Modern API**: Functional, chainable, and tree-shakable

### Why Controller-Service Pattern?
- **Separation of concerns**: Controllers handle HTTP (req/res), Services handle business logic
- **Testability**: Services can be unit-tested without Express
- **Reusability**: Services can be called from different controllers, cron jobs, etc.

### Why Feature-based Frontend Organization?
- **Co-location**: Related code lives together (hook + component + page)
- **Scalability**: Adding a new feature is adding a new folder, not scattering files across 10 directories
- **Reduced cognitive load**: Working on "projects" means looking at `features/projects/`, not 5 different directories

### Why Custom Hooks for Data Fetching?
- **Logic encapsulation**: Components only know about data, not how it's fetched
- **Reusability**: `useProjects()` can be used in any component
- **Optimistic updates**: Toggle/delete operations update UI instantly, revert on failure

### Why SQLite (via Prisma)?
- **Zero setup**: No database server installation needed
- **Portable**: Database is a single file (`dev.db`)
- **Prisma abstraction**: Switching to PostgreSQL requires only changing the `provider` in `schema.prisma`

## ⚙️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, Vite |
| Styling | Tailwind CSS 3, custom design system |
| Animations | Framer Motion |
| Icons | Lucide React |
| HTTP Client | Axios with interceptors |
| Routing | React Router v7 |
| Backend | Node.js, Express 4, TypeScript |
| Validation | Zod |
| Database | SQLite (via Prisma ORM) |
| Auth | JWT + HTTP-only cookies |
| Password | bcryptjs (12 rounds) |

## 🚀 Getting Started

### Prerequisites
- Node.js 20+ installed

### Environment Variables

Before running the application, you need to set up the environment variables.

#### Server (`server/.env`)
Create a `.env` file in the `server` directory (see `.env.example`):
- `DATABASE_URL`: Database connection string (default: `file:./dev.db`)
- `JWT_SECRET`: Secret key for signing JWT tokens
- `PORT`: Port the server runs on (default: `3001`)
- `NODE_ENV`: Environment mode (`development`, `production`, or `test`)
- `CLIENT_URL`: The URL of your frontend application (for CORS)

#### Client (`client/.env`)
Create a `.env` file in the `client` directory (see `.env.example`):
- `VITE_API_URL`: The base URL for the backend API

### Setup

```bash
# 1. Install server dependencies
cd server
npm install

# 2. Set up environment variables
# Copy .env.example to .env and update values
cp .env.example .env

# 3. Push database schema (creates SQLite database)
npx prisma db push

# 4. Install client dependencies
cd ../client
npm install

# 5. Set up environment variables
# Copy .env.example to .env and update values
cp .env.example .env
```

### Running

```bash
# Terminal 1 — Start the server
cd server
npx tsx --env-file=.env src/index.ts

# Terminal 2 — Start the client
cd client
npx vite
```

- **Client**: http://localhost:5173
- **Server**: http://localhost:3001
- **API Health**: http://localhost:3001/api/health

## 📋 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/signup` | ❌ | Register user |
| POST | `/api/auth/login` | ❌ | Login user |
| POST | `/api/auth/logout` | ✅ | Logout user |
| GET | `/api/auth/me` | ✅ | Get current user |
| GET | `/api/projects` | ✅ | List projects |
| POST | `/api/projects` | ✅ | Create project |
| GET | `/api/projects/:id` | ✅ | Get project + todos |
| PUT | `/api/projects/:id` | ✅ | Update project |
| DELETE | `/api/projects/:id` | ✅ | Delete project |
| POST | `/api/todos/projects/:id/todos` | ✅ | Create todo |
| PUT | `/api/todos/:id` | ✅ | Update todo |
| PATCH | `/api/todos/:id/toggle` | ✅ | Toggle complete |
| DELETE | `/api/todos/:id` | ✅ | Delete todo |
