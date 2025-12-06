/**
 * Authentication Routes Configuration
 * 
 * Defines all authentication-related HTTP endpoints.
 * Sets up dependency injection chain: DataSource -> Repository -> Controller
 * 
 * Best Practices:
 * - Keep route definitions simple and focused
 * - Use dependency injection for testability
 * - Apply middleware where needed (e.g., authentication)
 * - Group related endpoints together
 */

import { Router } from "express";
import { AuthController } from "./authController";
import { AuthDataSourceImpl, AuthRepositoryImpl } from "../../infrastructure";
import { AuthDataSource } from "../../domain";
import { AuthMiddleware } from "../middleware/auth.middleware";


export class AuthRoutes {
    /**
     * Returns router with all authentication routes
     * 
     * Sets up the dependency injection chain:
     * DataSource -> Repository -> Controller
     * 
     * @returns Express Router with auth endpoints
     * 
     * Best Practices:
     * - Initialize dependencies in route setup
     * - Apply middleware to protected routes
     * - Use RESTful naming conventions
     */
    static get routes(): Router {
        const router = Router();

        // Dependency injection setup
        // This follows Clean Architecture: Infrastructure -> Domain -> Presentation
        const datasources = new AuthDataSourceImpl();
        const authRepository = new AuthRepositoryImpl(datasources);
        const controller = new AuthController(authRepository);

        // Public routes (no authentication required)
        router.post('/register', controller.registerUser);
        router.post('/login', controller.loginUser);
        
        // Protected route (requires JWT authentication)
        // Middleware validates token before controller execution
        router.get('/users', AuthMiddleware.validateJwt, controller.getUsers);

        return router;
    }
}