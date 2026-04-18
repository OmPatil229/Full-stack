# Full Stack Project

A high-performance monorepo setup using **Vite**, **pnpm Workspaces**, and **Node.js**.

## Structure

- `frontend/`: React application powered by Vite.
- `backend/`: Node.js Express server.
- `package.json`: Root configuration with workspace scripts.

## Getting Started

### Prerequisites

- [pnpm](https://pnpm.io/installation) installed.

### Installation

```bash
pnpm install
```

### Development

Run both frontend and backend concurrently:

```bash
pnpm dev
```

### Manual Controls

- **Start Frontend:** `cd frontend && pnpm dev`
- **Start Backend:** `cd backend && pnpm dev`

## Features

- 🚀 **Vite 6** for instant server start and HMR.
- 📦 **pnpm Workspaces** for optimized dependency management.
- 🎨 **Premium UI** with custom CSS design tokens.
- 🔗 **Built-in Connectivity** between frontend and backend.
