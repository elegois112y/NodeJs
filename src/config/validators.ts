export class Validators {
    /**
     * Email validation regex pattern
     * 
     * Validates basic email format:
     * - At least one character before @
     * - @ symbol
     * - At least one character after @
     * - Dot (.)
     * - At least one character after dot
     * 
     * Note: This is a basic email validation.
     * For production, consider using a more comprehensive email validator.
     * 
     * @returns RegExp pattern for email validation
     */
    static get email() {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    }
}