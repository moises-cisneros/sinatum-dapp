# Sinatum DApp - Technical Architecture

## Project Overview

Sinatum is a Web3 social platform built with Next.js 15, featuring dual authentication (Privy/Mock), responsive design, and modular architecture.

## Tech Stack

- **Frontend**: Next.js 15.2.4 (App Router), React 18, TypeScript
- **Styling**: TailwindCSS, shadcn/ui components
- **Authentication**: Privy (Web3) + Mock system for development
- **State Management**: React Context API, localStorage persistence
- **Build Tools**: Yarn, ESLint, TypeScript compiler

## Architecture Decisions

### Authentication System

- Dual provider system (Privy/Mock) controlled by environment variables
- Factory pattern implementation for provider switching
- Context-based state management for auth flow

### Routing Structure

- App Router (Next.js 13+) for file-based routing
- Shared layout pattern with AppLayout component
- Protected routes with authentication checks

### Component Organization

- Feature-based folder structure
- UI components separated from business logic
- Reusable hooks for common functionality

## Performance Metrics

- Bundle size: ~866 kB first load
- Build time: ~34 seconds
- Static pages: 15 pre-rendered pages
- Type-safe with zero TypeScript errors

## Deployment

- Optimized for Vercel deployment
- Environment-based configuration
- Production/development mode switching

## File Structure Summary

```bash
app/          → Next.js App Router pages
components/   → React components
src/          → Business logic & providers
lib/          → Utilities & services
public/       → Static assets
```

Generated: August 9, 2025
