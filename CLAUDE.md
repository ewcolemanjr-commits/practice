# Project

A React / Next.js web application.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Package manager**: npm

## Common Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint
npm run lint
```

## Project Structure

```
/
├── app/              # Next.js App Router pages and layouts
│   ├── layout.tsx    # Root layout
│   ├── page.tsx      # Home page
│   └── globals.css   # Global styles
├── public/           # Static assets
├── next.config.ts    # Next.js configuration
├── tailwind.config   # Tailwind configuration (via postcss)
├── tsconfig.json     # TypeScript configuration
└── CLAUDE.md
```

## Conventions

- Use TypeScript for all files
- Prefer server components by default; use `"use client"` only when needed
- Co-locate component-specific styles and tests with the component
- Use named exports for components
- Path alias `@/*` maps to the project root
