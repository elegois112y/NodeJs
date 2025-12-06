import { Request, Response } from "express";
import { RegisterAuthDto, AuthRepository, CustomError, RegisterUser, LoginAuthDto, LoginUser } from "../../domain";
import { JwtAdapter } from "../../config";
import { UserModel } from "../../data";

export class AuthController {
    /**
     * Constructor with dependency injection
     * 
     * @param authRepository - Repository for authentication operations
     */
    constructor(
        private readonly authRepository: AuthRepository
    ) {};

    /**
     * Centralized error handling method
     * 
     * @param res - Express response object
     * @param error - Error to handle (can be CustomError or unknown)
     */
    private handleError = (res: Response, error: unknown) => {
        if ( error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }

        // TODO: Log error details for debugging
        // TODO: Use consistent error response format
        return res.status(400).json({error: 'An unexpected error occurred'});
    }

    /**
     * Register a new user
     * 
     * POST /api/auth/register
     * 
     * @param req - Express request object
     * @param res - Express response object
     */
    registerUser = (req: Request, res: Response) => {
        const [error, registerUserDto] = RegisterAuthDto.create(req.body);
        if ( error ) return res.status(400).json({ error: error});
        
        new RegisterUser(this.authRepository)
        .execute( registerUserDto! )
        .then(data => res.json(data))
        .catch( error => this.handleError(res, error));
        
    }

    /**
     * Authenticate user and return JWT token
     * 
     * POST /api/auth/login
     * 
     * @param req - Express request object
     * @param res - Express response object
     */
    loginUser = (req: Request, res: Response) => {
        const [error, loginUserDto] = LoginAuthDto.create(req.body);

        if ( error ) return res.status(400).json({error: error});

        new LoginUser(this.authRepository)
        .execute( loginUserDto!)
        .then(data => res.json(data))
        .catch(error => this.handleError(res, error));

    }

    /**
     * Get current authenticated user
     * 
     * GET /api/auth/user (should be protected with auth middleware)
     * 
     * @param req - Express request object (should contain user from middleware)
     * @param res - Express response object
     * 
     * TODO: This method should use a use case instead of directly accessing the model
     * TODO: Add authentication middleware to protect this endpoint
     * TODO: Remove direct database access from controller
     */
    getUsers = (req: Request, res: Response) => {
        // TODO: Refactor to use a use case instead of direct model access
        // TODO: Add proper error handling
        // TODO: Add pagination if returning multiple users
        UserModel.find().then( users => {
            res.json({ user: req.body.user});
    }).catch( err => this.handleError(res, err) );
    }
}