# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build and Development Commands
- `npm run dev` - Run development server
- `npm run dev:https` - Run development server with HTTPS
- `npm run build` - Type check and build for production
- `npm run lint` - Run ESLint check
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run preview` - Preview production build

## Code Style Guidelines
- **TypeScript**: Strict mode enabled, no unused variables/parameters
- **Imports**: Use path aliases (@/...) for src directory imports
- **Formatting**: Use ESLint default formatting rules
- **Components**: Use functional components with React hooks
- **Error Handling**: Use Error Boundaries for component errors, throw with context in hooks
- **Naming**: PascalCase for components, camelCase for variables/functions, ALL_CAPS for constants
- **Context**: Create dedicated hooks for context access (e.g., useUser)
- **Types**: Define explicit interfaces for props and shared data types
- **File Structure**: Group related components in folders with appropriate CSS files