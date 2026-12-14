export class RedisService {
    #client;
    #defaultTtl;

    constructor({ redisConnection, defaultTtl = 180 }) {
        this.#client = redisConnection.getClient();
        this.#defaultTtl = defaultTtl;
    }

    // Build consistent Redis key for users
    #userKey(userId) {
        return `user:${userId}`;
    }

    // Save newly created or updated user with 180s TTL
    async setUser(userId, userData, ttl = this.#defaultTtl) {
        await this.#client.set(this.#userKey(userId), JSON.stringify(userData), {
            EX: ttl,
        });
    }

    // Fetch user and automatically renew the 180s TTL before it expires
    async getUserAndRenew(userId, ttl = this.#defaultTtl) {
        const cached = await this.#client.getEx(this.#userKey(userId), {
            EX: ttl,
        });
        return cached ? JSON.parse(cached) : null;
    }

    // Fetch user without renewing TTL (useful for inspection/debugging)
    async getUser(userId) {
        const cached = await this.#client.get(this.#userKey(userId));
        return cached ? JSON.parse(cached) : null;
    }

    // Manually renew TTL without reading data
    async renewUserTtl(userId, ttl = this.#defaultTtl) {
        return await this.#client.expire(this.#userKey(userId), ttl);
    }

    // Remove user from cache on delete
    async deleteUser(userId) {
        await this.#client.del(this.#userKey(userId));
    }
}
