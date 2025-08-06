# LocalFix Service Platform

## Overview

LocalFix is a comprehensive service marketplace platform that connects customers with local service providers. The application enables users to browse and book services across various categories like electrical, plumbing, carpentry, painting, landscaping, handyman services, cleaning, and HVAC. Service providers can register, manage their profiles, list services, and handle bookings through a dedicated dashboard. The platform includes an admin panel for provider approval and system management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with custom design system using CSS variables for theming
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and caching
- **Form Handling**: React Hook Form with Zod validation resolvers

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with structured error handling
- **Session Management**: Express sessions with PostgreSQL storage
- **Development**: Hot module replacement via Vite middleware in development

### Authentication System
- **Provider**: Replit's OpenID Connect (OIDC) authentication
- **Implementation**: Passport.js with OpenID Client strategy
- **Session Storage**: PostgreSQL-backed sessions using connect-pg-simple
- **Security**: HTTP-only secure cookies with CSRF protection

### Database Architecture
- **Database**: PostgreSQL via Neon serverless with connection pooling
- **ORM**: Drizzle ORM with type-safe schema definitions
- **Schema Design**: 
  - User management with role-based access (customer, provider, admin)
  - Provider profiles with approval workflow (pending, approved, rejected)
  - Service listings with categorization and pricing
  - Booking system with status tracking (pending, confirmed, completed, cancelled)
  - Review and rating system
  - Messaging system for customer-provider communication
- **Migrations**: Drizzle Kit for schema migrations and database management

### Data Models
- **Users**: Core user profiles with Replit integration
- **Providers**: Extended profiles for service providers with business information
- **Services**: Categorized service listings with pricing and descriptions
- **Bookings**: Appointment scheduling with status management
- **Reviews**: Rating and feedback system
- **Messages**: Internal communication system

### Security Architecture
- **Authentication**: Mandatory Replit OIDC for all authenticated routes
- **Authorization**: Role-based access control (RBAC) with middleware
- **Admin Access**: Simple password-based admin authentication for management functions
- **Data Validation**: Zod schemas for runtime type checking and API validation
- **Session Security**: Secure session configuration with appropriate timeouts

### File Organization
- **Monorepo Structure**: Shared schema and types between client and server
- **Client**: React application in `/client` directory
- **Server**: Express API in `/server` directory  
- **Shared**: Common types and schemas in `/shared` directory
- **Component Architecture**: Atomic design with reusable UI components

## External Dependencies

### Core Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting with WebSocket support
- **Replit Authentication**: Primary authentication provider using OIDC
- **Replit Hosting**: Platform deployment and environment management

### Development Tools
- **Vite**: Frontend build tool and development server
- **TypeScript**: Type safety across the entire stack
- **ESBuild**: Production server bundling
- **Drizzle Kit**: Database schema management and migrations

### UI/UX Libraries
- **Radix UI**: Headless component primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **Date-fns**: Date manipulation and formatting

### API and Data Management
- **TanStack Query**: Server state management and caching
- **Zod**: Schema validation and type inference
- **Wouter**: Lightweight routing solution
- **React Hook Form**: Form state management and validation