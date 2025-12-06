/**
 * User token response interface
 * 
 * Represents the response structure after successful authentication.
 * Contains the JWT token and user information.
 * 
 * @property token - JWT token string for authenticated requests
 * @property user - User information (without sensitive data like password)
 */
export interface UserToken {
    token: string,
    user: {
        id: string,
        name: string,
        email: string,
        roles: string[]
    };
}

/**
 * Token signing function type
 * 
 * Defines the signature for JWT token generation functions.
 * Used for dependency injection and testing.
 * 
 * @param payload - Data to encode in the token (typically user ID)
 * @param duration - Token expiration time (optional)
 * @returns Promise resolving to token string or null if generation fails
 */
export type SignToken = (
    payload: object, 
    duration?: number | string | undefined
) => Promise<string | null>;
