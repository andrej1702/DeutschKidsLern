# KidsGoGerman - German Learning App for Children

## Overview

KidsGoGerman is an interactive educational web application designed to teach German to children aged 6-12 years. The app focuses on three core learning topics: articles (der, die, das), prepositions, and verb conjugation. It combines engaging, colorful design with structured learning exercises, drawing inspiration from Duolingo's engagement patterns and Khan Academy's learning clarity while maintaining a clean, modern aesthetic suitable for early teenagers.

The application uses a monorepo structure with a React-based frontend and an Express.js backend, currently using in-memory storage with plans for PostgreSQL integration via Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type safety and component-based architecture
- Vite as the build tool and development server with HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing instead of React Router
- Single Page Application (SPA) architecture with client-side navigation

**UI Component Strategy**
- Radix UI primitives for accessible, unstyled component foundations (@radix-ui/react-*)
- Shadcn UI component library (New York style variant) for consistent, customizable components
- Tailwind CSS for utility-first styling with custom design tokens
- Component structure follows atomic design principles with reusable UI components in `client/src/components/ui/`

**State Management**
- TanStack Query (React Query) for server state management and caching
- Local state management using React hooks (useState, useEffect, useCallback)
- Custom hooks for shared logic (e.g., `useChapterProgress` for localStorage-based progress tracking)

**Styling System**
- CSS variables for theming with light/dark mode support
- Custom color palette with semantic color tokens (primary, secondary, accent, etc.)
- Responsive design with mobile-first approach
- Custom fonts: Inter for UI, DM Sans for content, via Google Fonts CDN

**Key Features**
- Progress tracking stored in localStorage with serialization/deserialization logic
- Translation widget with mock data for German-English translations
- Exercise container with timer support and immediate feedback
- Completion modal with PDF export capability (placeholder)
- Breadcrumb navigation for hierarchical content structure

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and routing
- Node.js HTTP server wrapped around Express for WebSocket capability support
- TypeScript throughout the backend for type safety
- ESBuild for production bundling with selective dependency bundling

**Data Layer Strategy**
- Drizzle ORM configured for PostgreSQL with schema-first approach
- Schema definitions in `shared/schema.ts` for type sharing between frontend and backend
- Storage abstraction layer via `IStorage` interface in `server/storage.ts`
- Current implementation uses in-memory storage (`MemStorage` class) as placeholder
- Database migration system via Drizzle Kit (`drizzle.config.ts`)

**Authentication & Session Management**
- Prepared for session-based authentication (connect-pg-simple dependency present)
- User schema includes username/password fields with UUID primary keys
- Zod validation schemas derived from Drizzle schema for runtime validation

**API Design**
- RESTful API structure with `/api` prefix convention
- Request/response logging middleware with timing metrics
- JSON body parsing with raw body preservation for webhook support
- CORS and rate limiting dependencies available but not yet configured

**Build & Deployment**
- Dual build process: Vite for client, ESBuild for server
- Production server serves static client files from `dist/public`
- Development mode uses Vite dev server with middleware mode
- Selective bundling strategy for server dependencies to optimize cold start times

### External Dependencies

**UI & Component Libraries**
- Radix UI: Complete suite of accessible UI primitives (accordion, dialog, dropdown, select, etc.)
- Embla Carousel: Touch-friendly carousel component
- Lucide React: Icon library for consistent iconography
- React Hook Form with Zod resolvers for form validation
- Class Variance Authority (CVA) for component variant management
- CMDK for command palette functionality

**Data & Backend Services**
- Neon Database: Serverless PostgreSQL (@neondatabase/serverless)
- Drizzle ORM: Type-safe database ORM with Zod integration
- Express ecosystem: Session management, rate limiting, CORS

**Development Tools**
- TypeScript for static type checking across the entire stack
- TSX for running TypeScript in development
- Tailwind CSS with PostCSS for style processing
- Replit-specific plugins for development environment integration

**Third-Party Integrations (Prepared)**
- AI providers: Google Generative AI, OpenAI (dependencies present but not integrated)
- File handling: Multer for file uploads, XLSX for spreadsheet processing
- Email: Nodemailer configured but not actively used
- Payments: Stripe integration prepared
- WebSocket: WS library available for real-time features

**Asset Management**
- Custom background patterns with SVG illustrations (Brandenburg Gate, TV Tower, etc.)
- Favicon and branding assets
- Google Fonts loaded via CDN for typography

**Database Configuration**
- PostgreSQL dialect with connection via `DATABASE_URL` environment variable
- Migration files stored in `./migrations` directory
- Schema synchronization via `db:push` script for development