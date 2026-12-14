import { eq } from 'drizzle-orm';
import { DrizzleService } from './db.service.js';
import { RedisService } from './redis.service.js';
export class UserService {
    #db;
    #users;
    #redis;
    #cacheTtl;

    constructor(
        drizzleService = new DrizzleService(),
        redisService = new RedisService()
    ) {
        this.#db = drizzleService.db;
        this.#users = drizzleService.schema.users;
        this.#redis = redisService;
        this.#cacheTtl = Number(process.env.USER_CACHE_TTL) || 180;
    }
    async createUser({ name, email, phone }) {
        const [newUser] = await this.#db
            .insert(this.#users)
            .values({ name, email, phone })
            .returning();

        // Add newly created user to Redis with 180s TTL
        await this.#redis.setUser(newUser.id, newUser, this.#cacheTtl);
        return newUser;
    }

    async getAllUsers() {
        return await this.#db.select().from(this.#users);
    }

    async getUserById(id) {
        // 1. Check Redis and renew 180s TTL before it expires
        const cachedUser = await this.#redis.getUserAndRenew(id, this.#cacheTtl);
        if (cachedUser) {
            return { source: 'redis', user: cachedUser };
        }

        // 2. Fallback to PostgreSQL if cache missed/expired
        const [user] = await this.#db
            .select()
            .from(this.#users)
            .where(eq(this.#users.id, id));

        if (!user) return null;

        // 3. Re-cache in Redis with 180s TTL
        await this.#redis.setUser(user.id, user, this.#cacheTtl);
        return { source: 'db', user };
    }

    async updateUser(id, updateData) {
        const [updatedUser] = await this.#db
            .update(this.#users)
            .set(updateData)
            .where(eq(this.#users.id, id))
            .returning();

        if (!updatedUser) return null;

        // Update user info in Redis and reset 180s TTL
        await this.#redis.setUser(updatedUser.id, updatedUser, this.#cacheTtl);
        return updatedUser;
    }

    async deleteUser(id) {
        const [deletedUser] = await this.#db
            .delete(this.#users)
            .where(eq(this.#users.id, id))
            .returning();

        if (!deletedUser) return null;

        // Remove user from Redis
        await this.#redis.deleteUser(id);
        return deletedUser;
    }
}
