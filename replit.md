# Overview

CookSmart is a modern recipe discovery and kitchen management web application built with React and Express. The application helps users manage their kitchen ingredients, discover recipes based on what they have available, and maintain a shopping list for missing items. It features a clean, responsive interface with real-time recipe recommendations based on ingredient compatibility.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React SPA**: Modern React application using TypeScript with Vite as the build tool
- **UI Framework**: shadcn/ui components built on Radix UI primitives for accessibility and consistency
- **Styling**: Tailwind CSS with CSS variables for theming support (light/dark mode ready)
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation schemas

## Backend Architecture
- **Server Framework**: Express.js with TypeScript for type safety
- **API Design**: RESTful API structure with organized route handlers
- **Data Layer**: Repository pattern with an abstraction layer (IStorage interface) for data operations
- **Schema Validation**: Shared Zod schemas between frontend and backend for type consistency
- **Development Tools**: Hot reload with Vite integration in development mode

## Database Design
- **ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Schema Structure**: Well-defined relational schema with tables for:
  - Users and authentication
  - Ingredients with categorization
  - User-ingredient relationships for kitchen management
  - Recipes with rich metadata (nutrition, difficulty, cuisine, dietary restrictions)
  - User favorites and shopping lists
- **Migration System**: Drizzle migrations for database schema versioning

## Key Features Architecture
- **Ingredient Management**: Users can add/remove ingredients from their virtual kitchen
- **Recipe Discovery**: Smart recipe filtering based on available ingredients, cuisine preferences, cooking time, and dietary restrictions
- **Compatibility Scoring**: Recipes are ranked by ingredient compatibility and missing ingredient count
- **Shopping List Integration**: Automatic generation of shopping lists for missing recipe ingredients
- **Favorites System**: User can save and manage favorite recipes

## Development Environment
- **Replit Integration**: Specialized Vite plugins for Replit development environment
- **Build Process**: Separate build configurations for client (Vite) and server (esbuild)
- **Type Safety**: Shared types between client and server via TypeScript path mapping
- **Development Workflow**: Single command development with concurrent client/server hot reload

# External Dependencies

## Database Services
- **PostgreSQL**: Primary database using Neon Database serverless PostgreSQL
- **Connection Pooling**: @neondatabase/serverless for optimized database connections

## UI and Component Libraries
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives
- **Lucide React**: Modern icon library for consistent iconography
- **Embla Carousel**: Touch-friendly carousel component for recipe browsing
- **CMDK**: Command palette component for search functionality

## Development and Build Tools
- **Vite**: Modern build tool with hot module replacement
- **TypeScript**: Type safety across the entire application stack
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **ESBuild**: Fast JavaScript bundler for server-side code

## Data Management
- **TanStack Query**: Powerful data synchronization for React applications
- **Date-fns**: Modern date utility library for time-based features
- **Class Variance Authority**: Type-safe component variant management

## Form and Validation
- **React Hook Form**: Performant forms with minimal re-renders
- **Zod**: TypeScript-first schema validation library
- **@hookform/resolvers**: Integration layer between React Hook Form and Zod

## Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **Express session middleware**: Server-side session management