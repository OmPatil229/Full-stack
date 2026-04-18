# Full Stack Project Walkthrough

I have successfully configured your project with a modern monorepo structure using **Vite**, **React JS**, and **pnpm Workspaces**.

## Project Structure

The project is now partitioned into two main directories:

- **`frontend/`**: A React application initialized with Vite. It features a premium, responsive design with glassmorphism effects.
- **`backend/`**: A Node.js application with Express and CORS pre-configured. It includes a health check API endpoint.
- **Root**: Contains workspace configuration to manage both projects as a single unit.

---

## Key Configurations

### 1. `pnpm-workspace.yaml`
This file in the root directory enables pnpm workspaces, allowing you to manage dependencies across both folders efficiently.

```yaml
packages:
  - 'frontend'
  - 'backend'
```

### 2. Root `package.json`
I've added convenience scripts to the root to manage the entire stack:
- `pnpm dev`: Runs both the frontend and backend in parallel.
- `pnpm install:all`: Installs all dependencies across the workspace.

### 3. Backend Health Check
The backend is set up at `backend/src/index.js` with a default route at `http://localhost:5000/api/health`.

### 4. Premium Frontend
The frontend now includes:
- **Responsive Typography**: Using Google Fonts (Inter & Outfit).
- **Modern UI**: Custom CSS Design Tokens, Glassmorphism cards, and a sleek dark theme.
- **Dynamic Connection**: The frontend automatically checks the backend status and displays it on the landing page.

---

## How to Run

1. **Install Dependencies**:
   Open a terminal in the root directory and run:
   ```powershell
   pnpm install
   ```

2. **Start Development Server**:
   ```powershell
   pnpm dev
   ```

3. **Access the App**:
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000`

---

## Design Highlights

I've implemented a Tech Luxury aesthetic:
- **Contrast**: Deep navy backgrounds with vibrant indigo accents.
- **Interactivity**: Hover transitions and smooth scaling on cards.
- **Visuals**: A custom-generated hero image representing the modern full-stack developer experience.
