import jwt, { SignOptions, Secret } from 'jsonwebtoken';
import {envs} from './index';

const JWT_SECRET: Secret = envs.JWT_SECRET_KEY

export class JwtAdapter {
    /**
     * Generates a JWT token with the provided payload
     * 
     * @param payload - Data to encode in the token (typically user ID)
     * @param duration - Token expiration time (default: '2h')
     * @returns Promise resolving to token string or null if generation fails
     */
    static async generateToken(
        payload: object, 
        duration: SignOptions['expiresIn'] = '2h'
    ): Promise<string | null> {
        return new Promise((resolve) => {
            const options: SignOptions = { expiresIn: duration };
            
            jwt.sign(payload, JWT_SECRET, options, (err, token) => {
                if (err) {
                    console.error('Error generating token:', err);
                    return resolve(null);
                }
                resolve(token!);
            });
        })
    }

    /**
     * Verifies and decodes a JWT token
     * 
     * @param token - JWT token string to verify
     * @returns Promise resolving to decoded payload or null if verification fails
     */
    static async verifyToken<T>(token: string): Promise<T | null> {
        return new Promise((resolve) => {
            jwt.verify(token, JWT_SECRET, (err, decoded) => {
                if (err) return resolve(null);

                resolve(decoded as T);
            });
        });
    }
};
