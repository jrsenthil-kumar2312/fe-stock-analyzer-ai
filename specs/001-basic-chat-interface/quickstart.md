# Quickstart: Basic Chat Interface

**Feature**: 001-basic-chat-interface
**Date**: 2026-01-24

## Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher (or pnpm/yarn)

## Project Setup

### 1. Initialize Project

```bash
# Create new Vite + React + TypeScript project
npm create vite@latest fe-stock-analyzer-ai -- --template react-ts

# Navigate to project
cd fe-stock-analyzer-ai

# Install dependencies
npm install
```

### 2. Install Tailwind CSS

```bash
# Install Tailwind and dependencies
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind config
npx tailwindcss init -p
```

### 3. Configure Tailwind

Update `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Update `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 4. Install Testing Dependencies

```bash
# Install Vitest and React Testing Library
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom @testing-library/user-event
```

Update `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
```

Create `src/test/setup.ts`:

```typescript
import '@testing-library/jest-dom'
```

Update `package.json` scripts:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage"
  }
}
```

## Directory Structure

Create the following directory structure:

```bash
mkdir -p src/components/Chat
mkdir -p src/hooks
mkdir -p src/types
mkdir -p src/utils
mkdir -p tests/components
mkdir -p tests/hooks
mkdir -p tests/integration
```

## Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (http://localhost:5173) |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run test` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |

## Verification

After setup, verify the environment:

```bash
# Start dev server
npm run dev

# In another terminal, run tests
npm run test
```

You should see:
- Dev server running at http://localhost:5173
- Test runner watching for changes

## Next Steps

1. Run `/speckit.tasks` to generate implementation tasks
2. Implement components following contracts in `contracts/components.md`
3. Use data model from `data-model.md` for TypeScript types
4. Test each component as implemented
