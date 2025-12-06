import { UserMapper } from "../../infrastructure/index";
import { BcryptAdapter } from "../../config";
import { UserModel } from "../../data";
import { AuthDataSource, CustomError, LoginAuthDto, RegisterAuthDto, UserEntity } from "../../domain";

type hashPassword = (password: string) => string;
type comparePassword = (password: string, hashedPassword: string) => boolean;

export class AuthDataSourceImpl implements AuthDataSource {
    /**
     * Constructor with dependency injection
     * 
     * @param hashPassword - Password hashing function (injectable for testing)
     * @param comparePassword - Password comparison function (injectable for testing)
     */
    constructor(
        private readonly hashPassword: hashPassword = BcryptAdapter.hash,
        private readonly comparePassword: comparePassword = BcryptAdapter.compare,
    ) {}
    
    /**
     * Authenticates user credentials
     * 
     * @param LoginAuthDto - Login credentials (email and password)
     * @returns Promise resolving to authenticated UserEntity
     * @throws CustomError.unauthorized if credentials are invalid
     * @throws CustomError.internalServerError for unexpected errors
     */
    async login(LoginAuthDto: LoginAuthDto): Promise<UserEntity> {
        try {
            const {email, password} = LoginAuthDto;

            const user = await UserModel.findOne({ email });
            if ( !user ) {
                throw CustomError.unauthorized('Invalid credentials');
            }

            const isPasswordValid = this.comparePassword(password, user.password);

            if (!isPasswordValid) {
                throw CustomError.unauthorized('Invalid credentials');
            }

            return UserMapper.toEntity(user);
        } catch (error) {
            if (error instanceof CustomError) {
                throw error;
            }

            console.error(error);
            throw CustomError.internalServerError('Internal server error');
        }
    }

    /**
     * Registers a new user
     * 
     * @param RegisterAuthDto - Registration data (name, email, password)
     * @returns Promise resolving to created UserEntity
     * @throws CustomError.badRequest if user already exists
     * @throws CustomError.internalServerError for unexpected errors
     */
    async register(RegisterAuthDto: RegisterAuthDto): Promise<UserEntity> {
        try {
            const { name, email, password } = RegisterAuthDto;

            const existsEmail = await UserModel.findOne({ email });
            if ( existsEmail ) {
                throw CustomError.badRequest('User already exists');
            }

            const user = new UserModel({
                name,
                email,
                password: this.hashPassword(password),
            });

            await user.save();

            return UserMapper.toEntity(user);

        } catch (error) {
            if (error instanceof CustomError) {
                throw error;
            }
            
            console.error(error);
            throw CustomError.internalServerError('Internal server error');
        }
    }
}