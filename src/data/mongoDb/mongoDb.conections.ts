import mongoose from "mongoose";

/**
 * MongoDB connection configuration
 * 
 * @property dbName - Name of the database to connect to
 * @property mongoUrl - MongoDB connection string (e.g., mongodb://localhost:27017)
 */
interface IMongoDbConections {
    dbName: string;
    mongoUrl: string;
}

export class MongoDbConections {
    /**
     * Establishes connection to MongoDB database
     * 
     * @param IMongoDbConections - Connection configuration object
     * @returns Promise that resolves when connection is established
     * @throws Error if connection fails
     * TODO: Add connection options (retry, timeout, etc.)
     * TODO: Add connection state management
     * TODO: Consider connection pooling configuration
     */
    static async connectDb(IMongoDbConections: IMongoDbConections) {
        const {dbName, mongoUrl} = IMongoDbConections;

        await mongoose.connect(mongoUrl, {
            dbName: dbName,
            // TODO: Add production connection options:
            // - maxPoolSize: maximum number of connections
            // - serverSelectionTimeoutMS: timeout for server selection
            // - socketTimeoutMS: timeout for socket operations
        }).then(() => {
            console.log(`MongoDB connected`);
            return true;
        }).catch((error) => {
            console.error('MongoDB connection error:', error.message);
            throw error;
        });
    }
}