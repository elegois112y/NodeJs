import { Validators } from "../../../config";

export class RegisterAuthDto {
    /**
     * Private constructor to enforce validation through static create method
     * 
     * @param name - User's full name
     * @param email - User's email address (must be valid email format)
     * @param password - User's password (must be at least 6 characters)
     */
    private constructor(
        public name: string,
        public email: string,
        public password: string,
    ) {};

    /**
     * Creates and validates a RegisterAuthDto from a plain object
     * 
     * @param object - Plain object with registration data (from HTTP request)
     * @returns Tuple: [error message?, RegisterAuthDto?]
     *         - If validation fails: [error message, undefined]
     *         - If validation succeeds: [undefined, RegisterAuthDto]
     */
    static create(object: {[key: string]: any }): [string?, RegisterAuthDto?] {
        const { name, email, password } = object;
        
        if ( !name ) {
            return ['Name is required'];
        }
        if ( !email ) {
            return ['Email is required'];
        }
        
        if ( !Validators.email.test(email) ) {
            return ['Email is invalid'];
        }
        
        if ( !password ) {
            return ['Password is required'];
        }
        
        if ( password.length < 6 ) {
            return ['Password must be at least 6 characters'];
        }

        return [
            undefined,
            new RegisterAuthDto(
                name,
                email,
                password,
            )
        ];
    }
}