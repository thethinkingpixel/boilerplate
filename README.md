# Full Stack AI Boilerplate

This is a modern, production-ready boilerplate for building full-stack AI applications. It's built with a monorepo architecture and includes a complete setup for web, backend services, database, authentication, and real-time AI capabilities.

## 🚀 Stack

### Monorepo
- **TurboRepo**: High-performance build system.
- **pnpm**: Fast, disk space efficient package manager.

### Web App (`apps/web`)
- **Next.js 15 (App Router)**: The React framework for the web.
- **TypeScript**: Static typing.
- **Tailwind CSS v4**: Utility-first CSS framework.
- **shadcn/ui**: Reusable components built with Radix UI and Tailwind CSS.
- **tRPC**: End-to-end typesafe APIs.
- **Drizzle ORM**: TypeScript ORM for SQL databases (PostgreSQL).
- **Better Auth**: Authentication solution.
- **Inngest**: Event-driven background jobs and workflows.
- **PostHog**: Product analytics.

### Agent Service (`apps/agent`)
- **Node.js / Express**: Lightweight backend service.

### Database
- **PostgreSQL**: Relational database (local via Docker or cloud via Neon).

## 🛠 Getting Started

### Prerequisites

- Node.js (v20+)
- pnpm (v8+)
- Docker (for local services)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/your-repo.git
    cd your-repo
    ```

2.  **Install dependencies:**
    ```bash
    pnpm install
    ```

3.  **Environment Setup:**
    Copy the example environment file and configure your secrets:
    ```bash
    cp .env.example .env.local
    ```
    You will need keys for:
    - Database (Postgres connection)
    - Better Auth
    - OpenAI API (if using AI features)
    - Inngest
    - Ngrok (for webhooks)

### Running Locally

1.  **Start Backend Services:**
    ```bash
    docker-compose up -d
    ```
    This starts:
    - `agent`: The Agent Service (port 8000)
    - `inngest`: Event orchestrator (port 8288)
    - `postgres`: Local database (port 5432)
    - `ngrok`: Tunnel for public access

2.  **Setup Database:**
    Run migrations to the local database:
    ```bash
    pnpm --filter @boilerplate/web db:push
    ```

3.  **Start Web App:**
    ```bash
    pnpm --filter @boilerplate/web dev
    ```
    Open [http://localhost:3000](http://localhost:3000) to see the app.

## 📁 Project Structure

```
.
├── apps
│   ├── web          # Next.js application
│   └── agent        # Node.js/Express service for AI agents
├── packages
│   ├── shared       # Shared types and utilities
│   └── config       # Shared configuration (ESLint, TSConfig)
└── docker-compose.yml
```

## 📝 Examples

- **TRPC**: Check `apps/web/src/trpc/routers/_app.ts` for a simple procedure.
- **Inngest**: Check `apps/web/src/inngest/functions.ts` for a "Hello World" function.

## 🤝 Contributing

Contributions are welcome! Please open an issue or pull request.

## 📄 License

This project is licensed under the MIT License.
