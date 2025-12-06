import { JwtAdapter } from "../../../config";
import { RegisterAuthDto } from "../../dtos/Auth/registerAuth.dto"
import { CustomError } from "../../errors/custom.error";
import { AuthRepository } from "../../Repositories/auth.repository";
import { UserToken, SignToken } from "../../types";

/**
 * Register use case interface
 * 
 * Defines the contract for user registration functionality.
 * Follows Interface Segregation Principle.
 */
interface RegisterUserUseCase {
    execute(RegisterAuthDto: RegisterAuthDto): Promise<UserToken>
}

export class RegisterUser implements RegisterUserUseCase {
    /**
     * Constructor with dependency injection
     * 
     * @param authRepository - Repository for authentication operations
     * @param signToken - Token generation function (injectable for testing)
     */
    constructor(
        private readonly authRepository: AuthRepository,
        private readonly signToken: typeof JwtAdapter.generateToken = JwtAdapter.generateToken,
    ){}

    /**
     * Executes the register use case
     * 
     * Creates a new user account and returns a JWT token.
     * 
     * @param RegisterAuthDto - Validated registration data (name, email, password)
     * @returns Promise resolving to user token and user information
     * @throws CustomError if registration fails or token generation fails
     */
    async execute(RegisterAuthDto: RegisterAuthDto): Promise<UserToken> {
        const user = await this.authRepository.register(RegisterAuthDto);

        const token = await this.signToken({id: user.id}, '2h');
        if (!token) {
            throw CustomError.internalServerError('Error generating Token');
        }

        return {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                roles: user.role
            }
        }
    }
}