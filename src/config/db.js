const { Pool } = require('pg');

const pool = new Pool(process.env.DATABASE_URL ? {
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  max: 10,
  idleTimeoutMillis: 30000
} : {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'ai_solutions',
  max: 10,
  idleTimeoutMillis: 30000
});

async function query(sql, params = []) {
  const result = await pool.query(sql, params);
  return result.rows;
}

async function testConnection() {
  const client = await pool.connect();
  client.release();
}

module.exports = { pool, query, testConnection };
