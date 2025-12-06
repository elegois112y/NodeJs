import express, { Router } from 'express';

/**
 * Server configuration options
 * 
 * @property port - Server port number (defaults to 3100)
 * @property routes - Express router containing all application routes
 */
interface Options {
    port?: number;
    routes: Router;
}


export class Server {
    public readonly app = express();
    private port: number;
    private routes: Router;

    /**
     * Server constructor
     * @param options - Server configuration options
     */
    constructor(options: Options) {
        const { port = 3100, routes } = options;

        this.port = port;
        this.routes = routes;
    }

    /**
     * Starts the Express server
     * 
     * Configures middleware and routes, then starts listening on the configured port.
     */
    async start() {
       
        this.app.use(express.json());
        
        this.app.use(express.urlencoded({ extended: true }));

        this.app.use(this.routes);

        // TODO: Add error handling for port already in use
        this.app.listen(this.port, () => {
            console.log(`Server is running on port ${this.port}`);
        });
    }
    
}