import { Request, Response, NextFunction } from "express";
import { JwtAdapter } from "../../config";
import { UserModel } from "../../data";

export class AuthMiddleware {
    /**
     * Validates JWT token from Authorization header
     * 
     * Extracts token from "Bearer <token>" format, verifies it,
     * and attaches the user to the request object.
     * 
     * @param req - Express request object
     * @param res - Express response object
     * @param next - Express next function
     * TODO: Use proper Express types instead of 'any'
     * TODO: Consider caching user lookups for performance
     * TODO: Add rate limiting for failed authentication attempts
     */
    static async validateJwt(req: any, res: any, next: any) {
        const authHeader = req.headers['Authorization'] || req.headers['authorization'];

        if ( !authHeader ) {
            return res.status(401).json({ error: 'No token provided' });
        }
        
        if ( !authHeader.startsWith('Bearer ') ) {
            return res.status(401).json({ error: 'Invalid token format' });
        }

        const token = authHeader.split(' ')[1];
        
        try {
            const payload = await JwtAdapter.verifyToken<{id: String}>(token);

            if ( !payload ) {
                return res.status(401).json({ error: 'Invalid or expired token' });
            }

            const user = await UserModel.findById(payload.id);

            if (!user) {
                return res.status(401).json({error: 'Invalid token - user not found'});
            }

            if (!req.body) req.body = {};
            req.body.user = user;
            
            next();
        } catch (error) {
            console.error('Error in validateJwt middleware:', error);
            return res.status(500).json({ error: 'Internal server error' });
        }
    }
}