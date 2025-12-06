# Node.js REST API with Clean Architecture

A Node.js/TypeScript REST API project built with Clean Architecture principles, featuring authentication, MongoDB integration, and Express.js server.

## Features

- ✅ **Clean Architecture** - Separation of concerns with Domain, Infrastructure, and Presentation layers
- ✅ **Authentication System** - User registration and login with JWT tokens
- ✅ **MongoDB Integration** - Database connection and user management
- ✅ **Password Security** - Bcrypt password hashing
- ✅ **Type Safety** - Full TypeScript implementation
- ✅ **Environment Configuration** - Secure environment variable management

## Tech Stack

- **Runtime**: Bun
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Language**: TypeScript
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs

## Installation

To install dependencies:

```bash
bun install
```

## Configuration

Create a `.env` file in the root directory with the following variables:

```env
PORT=3100
MONGO_URL=mongodb://localhost:27017
MONGO_DB_NAME=your_database_name
JWT_SECRET_KEY=your_secret_key_here
```

## Running the Application

### Development Mode

```bash
bun run dev
```

### Production Build

```bash
bun run build
bun run start
```

## Project Structure

```
src/
├── app.ts                 # Application entry point
├── config/               # Configuration (envs, JWT, bcrypt, validators)
├── data/                 # Data layer (MongoDB connections, models)
├── domain/               # Domain layer (entities, use cases, repositories, DTOs)
├── infrastructure/       # Infrastructure layer (implementations, mappers)
└── presentation/         # Presentation layer (controllers, routes, middleware)
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user and get JWT token
- `GET /api/auth/users` - Get current user (protected route)

## Architecture

This project follows **Clean Architecture** principles:

- **Domain Layer**: Business logic, entities, use cases, and repository interfaces
- **Infrastructure Layer**: Database implementations, external service adapters
- **Presentation Layer**: HTTP controllers, routes, and middleware

## Code Quality

- All code includes comprehensive comments with best practices
- TypeScript strict mode enabled
- Clean separation of concerns
- Dependency injection for testability

## Roadmap

See [ROADMAP.md](./ROADMAP.md) for detailed project roadmap and future improvements.

## Best Practices

The codebase follows industry best practices including:
- Clean Architecture principles
- Dependency Injection
- Error handling with custom errors
- Input validation using DTOs
- Secure password handling
- Type safety with TypeScript

## License

This project was created using `bun init` in bun v1.2.23. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
