import { Validators } from "../../../config";

export class LoginAuthDto {
    /**
     * Private constructor to enforce validation through static create method
     * 
     * @param email - User's email address (must be valid email format)
     * @param password - User's password
     */
    private constructor(
        public email: string,
        public password: string 
    ) {};

    /**
     * Creates and validates a LoginAuthDto from a plain object
     * 
     * @param object - Plain object with login data (from HTTP request)
     * @returns Tuple: [error message?, LoginAuthDto?]
     *         - If validation fails: [error message, undefined]
     *         - If validation succeeds: [undefined, LoginAuthDto]
     */
    static create(object: {[key: string]: any }): [string?, LoginAuthDto?] {
        const {email, password} = object;
        
        if ( !email ) {
            return ['Email is required'];
        }
        
        if ( !Validators.email.test(email) ) {
            return ['Email is invalid'];
        }
        
        if ( !password ) {
            return ['Password is required'];
        }
        
        return [
            undefined,
            new LoginAuthDto(
                email,
                password
            )
        ];
    }
}