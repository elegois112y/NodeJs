import { AuthRepository, CustomError } from "../..";
import { JwtAdapter } from "../../../config";
import { LoginAuthDto } from "../../dtos/Auth/loginAuth.dto";
import { UserToken } from "../../types";

/**
 * Login use case interface
 * 
 * Defines the contract for login functionality.
 * Follows Interface Segregation Principle.
 */
interface LoginUserUseCase {
    execute(loginData: LoginAuthDto): Promise<UserToken>
}

export class LoginUser implements LoginUserUseCase {
    /**
     * Constructor with dependency injection
     * 
     * @param authRepository - Repository for authentication operations
     * @param signToken - Token generation function (injectable for testing)
     */
    constructor(
        private readonly authRepository: AuthRepository,
        private readonly signToken: typeof JwtAdapter.generateToken = JwtAdapter.generateToken,
    ) {}

    /**
     * Executes the login use case
     * 
     * Authenticates user credentials and returns a JWT token.
     * 
     * @param loginData - Validated login credentials (email and password)
     * @returns Promise resolving to user token and user information
     * @throws CustomError if authentication fails or token generation fails
     */
    async execute(loginData: LoginAuthDto): Promise<UserToken> {
        const user = await this.authRepository.login(loginData);

        if (!user) {
            throw CustomError.badRequest('Invalid credentials');
        }

        const token = await this.signToken({ id: user.id }, '2h');

        if (!token) {
            throw CustomError.internalServerError('Error generating token');
        }

        return {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                roles: user.role
            }
        };
    }
}
