import { createClient } from 'redis';

export class RedisConnection {
    #client;

    constructor(redisUrl = process.env.REDIS_URL) {
        if (!redisUrl) {
            throw new Error('REDIS_URL environment variable is required');
        }

        this.#client = createClient({ url: redisUrl });

        this.#client.on('error', (err) => {
            console.error('[RedisConnection] Error:', err);
        });
    }

    async init() {
        await this.#client.connect();
        console.log('[RedisConnection] Initialized');
    }

    async destroy() {
        await this.#client.quit();
        console.log('[RedisConnection] Destroyed');
    }

    getClient() {
        return this.#client;
    }
}
