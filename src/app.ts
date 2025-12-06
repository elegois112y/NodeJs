import { Server } from "./presentation/Server";
import { AppRoutes } from "./presentation/routes";
import { envs } from "./config";
import { MongoDbConections } from "./data";

(()=> {
    main().catch((error) => {
        console.error('Failed to start application:', error);
        process.exit(1);
    });
})()

async function main() {
    await MongoDbConections.connectDb({
        dbName: envs.MONGO_DB_NAME,
        mongoUrl: envs.MONGO_URL,
    });

    new Server({
        port: envs.PORT,
        routes: AppRoutes.routes
    })
        .start()
    ;
}