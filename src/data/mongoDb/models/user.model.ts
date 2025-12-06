import mongoose, { Schema } from "mongoose";

/**
 * User schema definition
 * 
 * Defines the structure and validation rules for User documents.
 * 
 * TODO: Add email format validation
 * TODO: Add password strength validation (min length, etc.)
 * TODO: Add timestamps (createdAt, updatedAt)
 * TODO: Add indexes for email and name fields
 */
export const UserSchema = new Schema({
    name: { 
        type: String, 
        required: [true, 'Name is required'], 
        unique: true 
    },
    
    email: { 
        type: String, 
        required: [true, 'Email is required'], 
        unique: true 
        // TODO: Add email format validation
    },
    
    password: { 
        type: String, 
        required: [true, 'Password is required']
        // TODO: Add minimum length validation
    },
    
    img: { 
        type: String, 
        required: false 
    },
    
    roles: { 
        type: [String], 
        default: ['user'] 
    },
});

/**
 * User Mongoose model
 * 
 * Provides methods for interacting with User collection in MongoDB.
 * Use this model only in infrastructure layer, not in domain layer.
 */
export const UserModel = mongoose.model('User', UserSchema);