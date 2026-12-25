import pool from "../config/db.js";

export async function createUsersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      user_id SERIAL PRIMARY KEY,
      first_name VARCHAR(60) NOT NULL,
      last_name VARCHAR(60) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      phone VARCHAR(10) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'customer'
        CHECK (role IN ('customer', 'admin')),
      account_status VARCHAR(20) NOT NULL DEFAULT 'active'
        CHECK (account_status IN ('active', 'disabled')),
      city VARCHAR(100),
      state VARCHAR(100),
      joined_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      reset_token_hash VARCHAR(255),
      reset_expires_at TIMESTAMPTZ
    )
  `);
}

const PUBLIC_COLUMNS =
  "user_id, first_name, last_name, email, phone, role, account_status, city, state, joined_at";

export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return result.rows[0];
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE user_id = $1`,
    [id],
  );
  return result.rows[0];
}

export async function createUser({
  firstName,
  lastName,
  email,
  phone,
  passwordHash,
  city,
  state,
}) {
  const result = await pool.query(
    `INSERT INTO users (first_name, last_name, email, phone, password_hash, city, state)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING ${PUBLIC_COLUMNS}`,
    [firstName, lastName, email, phone, passwordHash, city, state],
  );
  return result.rows[0];
}
