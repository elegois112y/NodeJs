import { CustomError, UserEntity } from "../../domain";

export class UserMapper {
    /**
     * Converts a plain object (MongoDB document) to UserEntity
     * 
     * @param object - Plain object with user data (from MongoDB)
     * @returns UserEntity domain object
     * @throws CustomError if required fields are missing
     */
    static toEntity(object:{[key: string]:any}): UserEntity {
        const {_id, id, name, email, password, roles} = object;

        if (!_id && !id) { 
            throw CustomError.badRequest('Missing user id');
        }
        if (!name) { 
            throw CustomError.badRequest('Missing user name');
        }
        if (!email) { 
            throw CustomError.badRequest('Missing user email');
        }
        if (!password) { 
            throw CustomError.badRequest('Missing user password');
        }

        return new UserEntity(
            _id || id,
            name,
            email,
            password,
            roles || [], 
        );
    }
}