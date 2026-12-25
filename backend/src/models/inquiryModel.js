import pool from "../config/db.js";

export async function createInquiriesTable() {
  await pool.query(`CREATE EXTENSION IF NOT EXISTS pgcrypto`);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS inquiries (
      inquiry_id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid()::text,
      user_id INT REFERENCES users(user_id) ON DELETE SET NULL,
      order_id INT REFERENCES orders(order_id) ON DELETE SET NULL,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) NOT NULL,
      topic VARCHAR(20) NOT NULL
        CHECK (topic IN ('order', 'care', 'damaged', 'wholesale', 'other')),
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);
  await pool.query(
    "CREATE INDEX IF NOT EXISTS idx_inquiries_user_id ON inquiries(user_id)",
  );
  await pool.query(
    "CREATE INDEX IF NOT EXISTS idx_inquiries_order_id ON inquiries(order_id)",
  );
}

export async function createInquiry({
  userId,
  orderId,
  name,
  email,
  topic,
  message,
}) {
  const result = await pool.query(
    `INSERT INTO inquiries (user_id, order_id, name, email, topic, message)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [userId ?? null, orderId ?? null, name, email, topic, message],
  );
  return result.rows[0];
}

export async function findAllInquiries() {
  const result = await pool.query(
    `SELECT i.*, u.email AS account_email
     FROM inquiries i
     LEFT JOIN users u ON u.user_id = i.user_id
     ORDER BY i.created_at DESC`,
  );
  return result.rows;
}
