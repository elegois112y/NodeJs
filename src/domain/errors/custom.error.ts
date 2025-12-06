export class CustomError extends Error {
    /**
     * Constructor
     * 
     * @param message - Human-readable error message
     * @param statusCode - HTTP status code (400, 401, 403, 404, 500, etc.)
     */
    constructor(
        public message: string,
        public statusCode: number
    ){
        super(message);
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, CustomError);
        }
    }

    /**
     * Creates a 400 Bad Request error
     * 
     * Use for validation errors, malformed requests, etc.
     */
    static badRequest(message: string){
        return new CustomError(message, 400);
    }

    /**
     * Creates a 401 Unauthorized error
     * 
     * Use for authentication failures, missing/invalid tokens, etc.
     */
    static unauthorized(message: string){
        return new CustomError(message, 401);
    }

    /**
     * Creates a 403 Forbidden error
     * 
     * Use when user is authenticated but doesn't have permission.
     */
    static forbidden(message: string){
        return new CustomError(message, 403);
    }

    /**
     * Creates a 404 Not Found error
     * 
     * Use when requested resource doesn't exist.
     */
    static notFound(message: string){
        return new CustomError(message, 404);
    }

    /**
     * Creates a 500 Internal Server Error
     * 
     * Use for unexpected server errors.
     * Never expose internal error details to clients.
     */
    static internalServerError(message: string){
        return new CustomError(message, 500);
    }
}