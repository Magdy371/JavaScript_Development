import 'dotenv/config';
import express from 'express';
import { RedisConnection } from './src/config/redis.connection.js';
import { DrizzleService } from './src/services/db.service.js';
import { RedisService } from './src/services/redis.service.js';
import { UserService } from './src/services/user.service.js';
import { UserController } from './src/user.controller.js';
import { UserRoute } from './src/user.route.js';

const PORT = Number(process.env.PORT) || 3000;

async function bootstrap() {
    const drizzleService = new DrizzleService();
    const redisConnection = new RedisConnection();

    await drizzleService.init();
    await redisConnection.init();

    const redisService = new RedisService({
        redisConnection,
        defaultTtl: Number(process.env.USER_CACHE_TTL) || 180,
    });
    const userService = new UserService(drizzleService, redisService);
    const userController = new UserController(userService);
    const userRoute = new UserRoute(userController);

    const app = express();
    app.use(express.json());

    app.use('/users', userRoute.getRouter());

    // Error-handling middleware for errors forwarded via next(err)
    app.use((err, _req, res, _next) => {
        console.error('[Server] Unhandled error:', err);
        const status = err.status || 500;
        res.status(status).json({ message: err.message || 'Internal server error' });
    });

    const server = app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });

    const shutdown = async (signal) => {
        console.log(`\n[Server] ${signal} received, shutting down...`);
        server.close(async () => {
            await Promise.allSettled([
                redisConnection.destroy(),
                drizzleService.destroy(),
            ]);
            process.exit(0);
        });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
}

bootstrap().catch((err) => {
    console.error('[Bootstrap] Failed to start server:', err);
    process.exit(1);
});
