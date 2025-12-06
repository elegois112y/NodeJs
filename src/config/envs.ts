import 'dotenv/config';
import env from 'env-var';

/**
 * Validated environment variables
 * 
 * All variables are validated and typed at application startup.
 * Application will fail to start if any required variable is missing.
 * 
 * Required environment variables:
 * - PORT: Server port number
 * - MONGO_URL: MongoDB connection string
 * - MONGO_DB_NAME: MongoDB database name
 * - JWT_SECRET_KEY: Secret key for JWT token signing
 */
export const envs = {
    PORT: env.get('PORT').required().asPortNumber(),
    
    MONGO_URL: env.get('MONGO_URL').required().asString(),
    
    MONGO_DB_NAME: env.get('MONGO_DB_NAME').required().asString(),
    
    JWT_SECRET_KEY: env.get('JWT_SECRET_KEY').required().asString()
}

