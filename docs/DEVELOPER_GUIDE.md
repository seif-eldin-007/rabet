# Developer Guide - Rabet Monorepo

A practical guide for developers new to pnpm and Turborepo.

## 📋 Table of Contents

- [Key Concepts](#key-concepts)
- [Package Management](#package-management)
- [Running Apps](#running-apps)
- [Common Workflows](#common-workflows)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Key Concepts

### What's Different from Regular npm Projects?

**Monorepo Structure:**

- Instead of separate folders with their own `node_modules`, everything shares dependencies
- One `pnpm-lock.yaml` at the root instead of multiple `package-lock.json` files
- Install once, use everywhere

**Turborepo Benefits:**

- Run multiple apps simultaneously with one command
- Smart caching (if nothing changed, builds are instant)
- Run tasks in parallel across workspaces

**pnpm vs npm:**

- Faster installation and less disk space
- Better dependency management
- Almost identical commands to npm

---

## 📦 Package Management

### Installing Dependencies

#### Install all dependencies for the entire project

```bash
# From the root directory
pnpm install
```

#### Add a package to a specific workspace (app or package)

```bash
# Add to the web app (frontend)
pnpm add <package-name> --filter=web

# Add to the api app (backend)
pnpm add <package-name> --filter=api

# Add to the shared package
pnpm add <package-name> --filter=@repo/shared

# Examples:
pnpm add axios --filter=api
pnpm add zustand --filter=web
pnpm add zod --filter=@repo/shared
```

#### Add dev dependencies

```bash
# Add dev dependency to web
pnpm add -D <package-name> --filter=web

# Examples:
pnpm add -D @types/node --filter=api
pnpm add -D tailwindcss --filter=web
```

#### Add a package to the root (workspace-level tools)

```bash
# For tools used across the entire project
pnpm add -D <package-name> -w

# Examples:
pnpm add -D prettier -w
pnpm add -D husky -w
```

### Removing Dependencies

```bash
# Remove from specific workspace
pnpm remove <package-name> --filter=web
pnpm remove <package-name> --filter=api

# Examples:
pnpm remove axios --filter=api
pnpm remove lodash --filter=web
```

### Checking What's Installed

```bash
# List all dependencies in a workspace
pnpm list --filter=web
pnpm list --filter=api

# Check if a specific package is installed
pnpm list <package-name>
```

---

## 🚀 Running Apps

### Development Mode

#### Run ALL apps at once (recommended for full-stack development)

```bash
# This runs both web and api simultaneously
pnpm dev
```

#### Run a specific app only

```bash
# Run only the Next.js frontend
pnpm dev --filter=web

# Run only the backend API
pnpm dev --filter=api
```

#### Run multiple specific apps

```bash
# Run web and api (but not other packages)
pnpm dev --filter=web --filter=api
```

### Building for Production

```bash
# Build all apps
pnpm build

# Build specific app
pnpm build --filter=web
pnpm build --filter=api
```

### Running Other Scripts

```bash
# Run any script defined in workspace package.json
pnpm <script-name> --filter=<workspace>

# Examples:
pnpm test --filter=api
pnpm lint --filter=web
pnpm type-check --filter=@repo/shared
```

---

## 🔄 Common Workflows

### Starting Fresh (First Time Setup)

```bash
# 1. Clone the repo
git clone https://github.com/seif-ashraf-007/rabet.git
cd rabet

# 2. Install all dependencies
pnpm install

# 3. Set up environment variables (create .env files)
# Create apps/api/.env
# Create apps/web/.env.local

# 4. Start development
pnpm dev
```

### Daily Development Workflow

```bash
# 1. Pull latest changes
git pull

# 2. Install any new dependencies
pnpm install

# 3. Start both apps
pnpm dev

# Access:
# - Frontend: http://localhost:3000
# - Backend API: http://localhost:5000 (or your configured port)
```

### Adding a New Feature to Frontend

```bash
# 1. Install needed packages
pnpm add <package> --filter=web

# 2. Make your changes in apps/web/

# 3. Test it
pnpm dev --filter=web

# 4. Build to check for errors
pnpm build --filter=web
```

### Adding a New Feature to Backend

```bash
# 1. Install needed packages
pnpm add <package> --filter=api

# 2. Make your changes in apps/api/

# 3. Test it
pnpm dev --filter=api

# 4. Build to check for errors
pnpm build --filter=api
```

### Working with Shared Code

The `@repo/shared` package contains code used by both apps (types, schemas, constants).

```bash
# 1. Make changes in packages/shared/

# 2. The changes are automatically available in web and api
#    (no need to rebuild unless you want to type-check)

# 3. Both apps can import from it:
# import { UserSchema } from '@repo/shared'
```

### Updating Dependencies

```bash
# Check for outdated packages
pnpm outdated

# Update a specific package in a workspace
pnpm update <package-name> --filter=web

# Update all packages (be careful!)
pnpm update -r
```

### Cleaning Up

```bash
# Remove all node_modules and reinstall
pnpm clean  # (if you add this script to root package.json)
# or manually:
rm -rf node_modules apps/*/node_modules packages/*/node_modules
pnpm install

# Clear Turborepo cache
rm -rf .turbo apps/*/.turbo packages/*/.turbo
```

---

## 🛠️ npm to pnpm Cheat Sheet

| npm Command            | pnpm Equivalent                          | What it does                      |
| ---------------------- | ---------------------------------------- | --------------------------------- |
| `npm install`          | `pnpm install`                           | Install all dependencies          |
| `npm install <pkg>`    | `pnpm add <pkg> --filter=<workspace>`    | Add package to specific workspace |
| `npm install -D <pkg>` | `pnpm add -D <pkg> --filter=<workspace>` | Add dev dependency                |
| `npm uninstall <pkg>`  | `pnpm remove <pkg> --filter=<workspace>` | Remove package                    |
| `npm run dev`          | `pnpm dev`                               | Run dev script                    |
| `npm run build`        | `pnpm build`                             | Run build script                  |
| `npm update`           | `pnpm update`                            | Update packages                   |
| `npm list`             | `pnpm list`                              | List installed packages           |

---

## 🔍 Troubleshooting

### "Module not found" after installing a package

```bash
# 1. Make sure you installed it in the correct workspace
pnpm list <package-name>

# 2. Reinstall dependencies
pnpm install

# 3. Restart your dev server
# Ctrl+C to stop, then:
pnpm dev
```

### Changes in `@repo/shared` not reflecting in apps

```bash
# 1. Restart the dev servers
# The apps should hot-reload, but sometimes need a restart

# 2. If that doesn't work, rebuild:
pnpm build --filter=@repo/shared
pnpm dev
```

### Port already in use

```bash
# Find and kill the process using the port
# On Windows (Git Bash):
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or change the port in the app's configuration
```

### Cache issues (build not picking up changes)

```bash
# Clear Turborepo cache
pnpm turbo clean

# Or manually:
rm -rf .turbo apps/*/.turbo packages/*/.turbo

# Then rebuild:
pnpm build
```

### pnpm command not found

```bash
# Install pnpm globally
npm install -g pnpm

# Or use npx:
npx pnpm install
```

---

## 💡 Pro Tips

1. **Use filters efficiently**: `--filter=web` or `--filter=api` to work on one app at a time
2. **Leverage caching**: Turborepo caches builds, so unchanged code builds instantly
3. **Shared types**: Put TypeScript types in `@repo/shared` to share between frontend and backend
4. **Environment variables**: Each app can have its own `.env` file in its directory
5. **Parallel execution**: Running `pnpm dev` runs all apps in parallel automatically
6. **Workspace protocol**: When referencing local packages, use `"workspace:*"` in package.json

---

## 📚 Quick Reference

### Essential Commands

```bash
# Install everything
pnpm install

# Run all apps in dev mode
pnpm dev

# Run specific app
pnpm dev --filter=web
pnpm dev --filter=api

# Add package to workspace
pnpm add <package> --filter=<workspace>

# Remove package from workspace
pnpm remove <package> --filter=<workspace>

# Build everything
pnpm build

# Build specific app
pnpm build --filter=web
```

### Project Structure Quick Guide

```
rabet/
├── apps/
│   ├── api/          # Backend (add packages with --filter=api)
│   └── web/          # Frontend (add packages with --filter=web)
├── packages/
│   └── shared/       # Shared code (add packages with --filter=@repo/shared)
├── package.json      # Root config (workspace-level)
├── pnpm-lock.yaml   # Lock file (like package-lock.json)
└── pnpm-workspace.yaml  # Workspace configuration
```

---

## 🎓 Learning Resources

- [pnpm Documentation](https://pnpm.io/)
- [Turborepo Documentation](https://turbo.build/repo/docs)
- [Monorepo Best Practices](https://monorepo.tools/)

---

**Happy Coding! 🚀**

If you get stuck, remember: Turborepo and pnpm make development faster and more organized once you get the hang of it!
