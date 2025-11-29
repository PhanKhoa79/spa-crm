# 🛍️ Ecommerce Monorepo

Modern full-stack ecommerce platform built with **NX Monorepo** architecture.

## 📦 Project Structure

```
ecommerce-monorepo/
├── apps/
│   ├── api/               # NestJS Backend API
│   ├── user-web/          # Next.js User Frontend
│   └── admin-web/         # React + Vite Admin Dashboard
├── libs/
│   └── types/             # Shared TypeScript types
├── docker-compose.yml     # Infrastructure setup
└── .env                   # Environment variables
```

## 🛠️ Tech Stack

### Backend (NestJS)

- **Framework**: NestJS
- **ORM**: Prisma
- **Database**: MongoDB
- **Cache**: Redis
- **Storage**: MinIO (S3-compatible)
- **Payment**: Stripe / Sepay
- **Auth**: JWT
- **Rate Limiting**: Redis-based throttling

### Frontend User (Next.js)

- **Framework**: Next.js 14+ (App Router)
- **Styling**: TailwindCSS + shadcn/ui
- **State Management**: Zustand
- **Data Fetching**: TanStack Query
- **Forms**: React Hook Form + Zod

### Frontend Admin (React + Vite)

- **Framework**: React 18 + Vite
- **Styling**: TailwindCSS + shadcn/ui
- **State Management**: Redux Toolkit
- **Data Fetching**: TanStack Query
- **Tables**: TanStack Table v8
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or 20+
- npm or yarn
- Docker & Docker Compose

### 1. Install Dependencies

Already installed ✅

### 2. Setup Environment Variables

`.env` file created in project root with all necessary variables ✅

### 3. Start Infrastructure (MongoDB, Redis, MinIO)

```bash
docker-compose up -d
```

**Services:**

- MongoDB: `localhost:27017` (admin/admin123)
- Redis: `localhost:6379` (password: redis123)
- MinIO: `localhost:9000` (minioadmin/minioadmin123)
- MinIO Console: `localhost:9001`
- Redis Commander: `localhost:8081`

### 4. Initialize Prisma

```bash
# Generate Prisma Client
npx prisma generate --schema=apps/api/prisma/schema.prisma

# Push schema to MongoDB
npx prisma db push --schema=apps/api/prisma/schema.prisma
```

### 5. Run Applications

#### Backend API

```bash
npx nx serve api
```

API runs on: `http://localhost:3333`

#### User Web (Next.js)

```bash
npx nx serve user-web
```

User web runs on: `http://localhost:4000`

#### Admin Web (React + Vite)

```bash
npx nx serve admin-web
```

Admin web runs on: `http://localhost:4200`

## Run tasks

To run tasks with Nx use:

```sh
npx nx <target> <project-name>
```

For example:

```sh
npx nx build myproject
```

These targets are either [inferred automatically](https://nx.dev/concepts/inferred-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) or defined in the `project.json` or `package.json` files.

[More about running tasks in the docs &raquo;](https://nx.dev/features/run-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Add new projects

While you could add new projects to your workspace manually, you might want to leverage [Nx plugins](https://nx.dev/concepts/nx-plugins?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) and their [code generation](https://nx.dev/features/generate-code?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) feature.

To install a new plugin you can use the `nx add` command. Here's an example of adding the React plugin:

```sh
npx nx add @nx/react
```

Use the plugin's generator to create new projects. For example, to create a new React app or library:

```sh
# Generate an app
npx nx g @nx/react:app demo

# Generate a library
npx nx g @nx/react:lib some-lib
```

You can use `npx nx list` to get a list of installed plugins. Then, run `npx nx list <plugin-name>` to learn about more specific capabilities of a particular plugin. Alternatively, [install Nx Console](https://nx.dev/getting-started/editor-setup?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) to browse plugins and generators in your IDE.

[Learn more about Nx plugins &raquo;](https://nx.dev/concepts/nx-plugins?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) | [Browse the plugin registry &raquo;](https://nx.dev/plugin-registry?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Set up CI!

### Step 1

To connect to Nx Cloud, run the following command:

```sh
npx nx connect
```

Connecting to Nx Cloud ensures a [fast and scalable CI](https://nx.dev/ci/intro/why-nx-cloud?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) pipeline. It includes features such as:

- [Remote caching](https://nx.dev/ci/features/remote-cache?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Task distribution across multiple machines](https://nx.dev/ci/features/distribute-task-execution?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Automated e2e test splitting](https://nx.dev/ci/features/split-e2e-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Task flakiness detection and rerunning](https://nx.dev/ci/features/flaky-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

### Step 2

Use the following command to configure a CI workflow for your workspace:

```sh
npx nx g ci-workflow
```

[Learn more about Nx on CI](https://nx.dev/ci/intro/ci-with-nx#ready-get-started-with-your-provider?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Install Nx Console

Nx Console is an editor extension that enriches your developer experience. It lets you run tasks, generate code, and improves code autocompletion in your IDE. It is available for VSCode and IntelliJ.

[Install Nx Console &raquo;](https://nx.dev/getting-started/editor-setup?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Useful links

Learn more:

- [Learn more about this workspace setup](https://nx.dev/getting-started/intro#learn-nx?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Learn about Nx on CI](https://nx.dev/ci/intro/ci-with-nx?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Releasing Packages with Nx release](https://nx.dev/features/manage-releases?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [What are Nx plugins?](https://nx.dev/concepts/nx-plugins?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

And join the Nx community:

- [Discord](https://go.nx.dev/community)
- [Follow us on X](https://twitter.com/nxdevtools) or [LinkedIn](https://www.linkedin.com/company/nrwl)
- [Our Youtube channel](https://www.youtube.com/@nxdevtools)
- [Our blog](https://nx.dev/blog?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
