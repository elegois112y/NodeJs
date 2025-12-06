import { AuthDataSource, AuthRepository, LoginAuthDto, RegisterAuthDto, UserEntity } from "../../domain";

/**
 * Authentication repository implementation
 * 
 * Implements the domain repository interface.
 * This is a thin adapter layer that delegates to the data source.
 */
export class AuthRepositoryImpl implements AuthRepository {
    /**
     * Constructor with dependency injection
     * 
     * @param authDataSource - Data source for authentication operations
     */
    constructor(
        private readonly authDataSource: AuthDataSource,
    ){} 
    
    /**
     * Authenticates user credentials
     * 
     * Delegates to data source for actual implementation.
     * 
     * @param loginAuthDto - Login credentials
     * @returns Promise resolving to authenticated UserEntity
     */
    login(loginAuthDto: LoginAuthDto): Promise<UserEntity> {
        return this.authDataSource.login(loginAuthDto);
    }

    /**
     * Registers a new user
     * 
     * Delegates to data source for actual implementation.
     * 
     * @param registerAuthDto - Registration data
     * @returns Promise resolving to created UserEntity
     */
    register(registerAuthDto: RegisterAuthDto): Promise<UserEntity> {
        return this.authDataSource.register(registerAuthDto);
    }
}