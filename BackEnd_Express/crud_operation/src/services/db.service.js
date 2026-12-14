import { drizzle } from 'drizzle-orm/node-postgres';
import { sql } from 'drizzle-orm';
import pg from 'pg';
import * as schema from '../db/schema.js';
import databaseConfig from '../config/db.configs.js';

const { Pool } = pg;

export class DrizzleService {
    #pool;

    constructor(config = databaseConfig()) {
        const connectionString = process.env.DATABASE_URL;
        if (!connectionString) {
            throw new Error('DATABASE_URL not found');
        }

        this.#pool = new Pool({
            connectionString,
            max: config.maxConnections,
            idleTimeoutMillis: config.idleTimeoutMillis,
            connectionTimeoutMillis: config.connectionTimeoutMillis,
        });

        this.db = drizzle(this.#pool, { schema });
        this.schema = schema;
    }

    async init() {
        await this.db.execute(sql`SELECT 1`);
        console.log('[DrizzleService] Initialized');
    }

    async destroy() {
        await this.#pool.end();
        console.log('[DrizzleService] Destroyed');
    }
}
