import { compareSync, hashSync } from 'bcryptjs';

export class BcryptAdapter {
    /**
     * Hashes a plain text password
     * 
     * @param password - Plain text password to hash
     * @returns Hashed password string (includes salt)
     */
    static hash(password: string): string {
        return hashSync(password);
    }

    /**
     * Compares a plain text password with a hashed password
     * 
     * @param password - Plain text password to verify
     * @param hashedPassword - Hashed password to compare against
     * @returns true if passwords match, false otherwise
     */
    static compare(password: string, hashedPassword: string): boolean {
        return compareSync(password, hashedPassword);
    }
}