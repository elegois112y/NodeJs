import { Router } from "express";
import { AuthRoutes } from "./Auth/authRoutes";


export class AppRoutes {
    /**
     * Returns the main application router with all registered routes
     * 
     * @returns Express Router instance with all application routes
     * 
     */
    static get routes(): Router {
        const router = Router();
        router.use('/api/auth', AuthRoutes.routes);
        
        // Future route registrations:
        // Keep routes organized by domain/feature
        // router.use('/api/users', UserRoutes.routes);
        // router.use('/api/products', ProductRoutes.routes);
        // router.use('/api/orders', OrderRoutes.routes);
        
        return router;
    }
}