export default function databaseConfig() {
    return {
        maxConnections: Number(process.env.DB_MAX_CONNECTIONS) || 10,
        idleTimeoutMillis: Number(process.env.DB_IDLE_TIMEOUT_MS) || 30000,
        connectionTimeoutMillis: Number(process.env.DB_CONNECT_TIMEOUT_MS) || 5000,
    }
}