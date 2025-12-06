import { RegisterAuthDto, LoginAuthDto } from "../index";
import { UserEntity } from "../entities/user.entity";

export abstract class AuthDataSource {
    /**
     * Register a new user
     * 
     * @param RegisterAuthDto - Validated registration data
     * @returns Promise resolving to created UserEntity
     * @throws CustomError if user already exists or registration fails
     */
    abstract register(RegisterAuthDto: RegisterAuthDto): Promise<UserEntity>;
    
    /**
     * Authenticate user credentials
     * 
     * @param LoginAuthDto - Validated login credentials
     * @returns Promise resolving to authenticated UserEntity
     * @throws CustomError if credentials are invalid
     */
    abstract login(LoginAuthDto: LoginAuthDto): Promise<UserEntity>;
}
