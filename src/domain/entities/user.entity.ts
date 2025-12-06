/**
 * User domain entity
 * 
 * Represents a user in the business domain.
 * This is the core entity that business logic operates on.
 * 
 * @property id - Unique identifier for the user
 * @property name - User's full name
 * @property email - User's email address (should be unique)
 * @property password - Hashed password (never store plain text)
 * @property role - Array of user roles (e.g., ['user', 'admin'])
 * @property img - Optional profile image URL
 */
export class UserEntity {
    constructor(
        public id: string,
        public name: string,
        public email: string,
        public password: string, 
        public role: string[],
        public img?: string,
    ) {};
}