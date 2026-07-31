# Changelog

## v0.1.0 - Project Foundation

### Added

- Repository initialization
- TypeScript
- ESLint
- Prettier
- Husky
- lint-staged
- Docker infrastructure
- Redis
- Environment configuration
- GitHub Actions

## v0.2.0 - Backend Foundation

### Added

- Express server
- Production project structure
- Environment configuration
- Middleware pipeline
- Structured logging with Pino
- Versioned API routing
- Production health endpoint
- Global error handling
- Standardized API responses

## v0.3.0 - Database Layer and Prisma

### Added

- Prisma ORM
- Supabase PostgreSQL integration
- Database migrations
- Seed script
- Shared Prisma Client
- Repository layer
- Transaction support
- Database error translation

## v0.4.0 - Authentication & Authorization

### Added

- Registration
- Login
- JWT Authentication
- Refresh Tokens
- Rotation
- Logout
- Authentication Middleware
- RBAC
- Protected Routes

## v0.5.0 - Event Management

### Added

- Event Entity
- Venue Entity
- CRUD APIs
- Pagination
- Filtering
- Searching
- Validation
- Event Status

## v0.6.0 - Venue and Seat Management

### Added

- Seat module added.
- Automatic seat generation.
- Seat querying APIs.
- Filtering.
- Pagination.
- Documentation updates.

## v0.7.0 - Booking Management

### Added

- Booking module
- Booking APIs
- Reservation workflow
- Transactional booking creation
- Double booking prevention
- Seat locking
- Reservation expiration
- Booking cancellation

## v0.8.0 - Redis Integration

### Added

- Redis integration
- Event list caching
- Event detail caching
- Dynamic cache keys
- Cache invalidation
- API rate limiting
- Graceful Redis fallbacks
- Shared Redis infrastructure

### Improvements

- Reduced repeated database queries
- Improved API response times
- Centralized Redis abstraction
- Production-friendly cache management
- Cleaner infrastructure organization

## v0.9.0 - BullMQ Integration

### Added

- BullMQ integration
- Shared queue infrastructure
- Booking expiration queue
- Email queue
- Refresh token cleanup queue
- Producer–Worker–Processor architecture
- Delayed job scheduling
- Automatic retries with exponential backoff
- Failed job inspection
- Shared worker lifecycle logging
- Bull Board integration

### Improvements

- Removed synchronous email delivery from HTTP requests
- Replaced cron-based cleanup with delayed jobs
- Reduced coupling between business services and infrastructure
- Standardized background job architecture across modules
- Improved reliability through retry and failure recovery
- Established a scalable foundation for future asynchronous features
