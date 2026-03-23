# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

`proxmox-monitor` is a monitoring tool for Proxmox VE and Hetzner Cloud infrastructure, built with Next.js (App Router).

## Tech Stack

- **Framework:** Next.js (App Router) with TypeScript
- **Runtime:** Node.js
- **ORM:** Prisma
- **Validation:** Zod
- **Infrastructure:** Proxmox VE API, Hetzner Cloud API

## Commands

```bash
npm run dev   # Start development server
npm test      # Run all tests
```

## Testing

Follow **TDD (Red-Green-Refactor)** strictly — write a failing test first, then implement the minimum code to make it pass, then refactor.

- **Backend / API routes / utilities:** Jest
- **Frontend / React components:** React Testing Library

Run a single test file:
```bash
npx jest path/to/file.test.ts
```

## Architecture

Next.js App Router conventions apply:
- `app/` — pages, layouts, and API routes (`route.ts`)
- Server Components by default; use `"use client"` only when necessary
- Prisma client is the data layer; always validate external input with Zod before it reaches Prisma
- Proxmox and Hetzner API calls belong in server-side code (API routes or Server Components), never in client components
