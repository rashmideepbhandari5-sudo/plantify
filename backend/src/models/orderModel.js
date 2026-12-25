import pool from "../config/db.js";

export async function createOrdersTables() {
  await pool.query(`CREATE EXTENSION IF NOT EXISTS pgcrypto`);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS orders (
      order_id SERIAL PRIMARY KEY,
      user_id INT REFERENCES users(user_id) ON DELETE SET NULL,
      order_date TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      order_status VARCHAR(20) NOT NULL DEFAULT 'to_pack'
        CHECK (order_status IN ('to_pack', 'delivered')),
      subtotal NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (subtotal >= 0),
      discount_amount NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (discount_amount >= 0),
      shipping_fee NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (shipping_fee >= 0),
      total_amount NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (total_amount >= 0),
      shipping_address VARCHAR(255) NOT NULL,
      delivered_at TIMESTAMPTZ,
      notified_at TIMESTAMPTZ
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS order_items (
      order_id INT NOT NULL REFERENCES orders(order_id) ON DELETE CASCADE,
      plant_id VARCHAR(36) NOT NULL REFERENCES plants(plant_id) ON DELETE RESTRICT,
      quantity INT NOT NULL CHECK (quantity > 0),
      unit_price NUMERIC(10, 2) NOT NULL CHECK (unit_price >= 0),
      line_total NUMERIC(10, 2) NOT NULL CHECK (line_total >= 0),
      PRIMARY KEY (order_id, plant_id)
    )
  `);
  await pool.query(
    "CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id)",
  );
  await pool.query(
    "CREATE INDEX IF NOT EXISTS idx_order_items_plant_id ON order_items(plant_id)",
  );
}

const ORDER_SELECT = `
  SELECT
    o.*,
    u.first_name,
    u.last_name,
    u.email,
    u.phone,
    u.city,
    u.state,
    COALESCE(
      json_agg(
        json_build_object(
          'plant_id', oi.plant_id,
          'common_name', p.common_name,
          'quantity', oi.quantity,
          'unit_price', oi.unit_price,
          'line_total', oi.line_total,
          'image_urls', p.image_urls
        )
        ORDER BY p.common_name
      ) FILTER (WHERE oi.plant_id IS NOT NULL),
      '[]'
    ) AS items
  FROM orders o
  LEFT JOIN users u ON u.user_id = o.user_id
  LEFT JOIN order_items oi ON oi.order_id = o.order_id
  LEFT JOIN plants p ON p.plant_id = oi.plant_id
`;

export async function createOrder({ userId, shippingAddress, items }) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const plantIds = items.map((item) => item.plant_id);
    const plantsResult = await client.query(
      `SELECT * FROM plants
       WHERE plant_id = ANY($1::varchar[]) AND is_active
       FOR UPDATE`,
      [plantIds],
    );
    const plants = new Map(
      plantsResult.rows.map((plant) => [plant.plant_id, plant]),
    );

    let subtotal = 0;
    let discountAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const plant = plants.get(item.plant_id);
      if (!plant) {
        throw Object.assign(new Error(`Plant not found: ${item.plant_id}`), {
          status: 400,
        });
      }
      if (plant.stock < item.quantity) {
        throw Object.assign(
          new Error(`Only ${plant.stock} left in stock for ${plant.common_name}`),
          { status: 400 },
        );
      }

      const unitPrice = Number(plant.price);
      const lineTotal = Number((unitPrice * item.quantity).toFixed(2));
      subtotal += lineTotal;

      const discountPct = Number(plant.discount_pct) || 0;
      if (discountPct > 0) {
        const original = unitPrice / (1 - discountPct / 100);
        discountAmount +=
          (Number(original.toFixed(2)) - unitPrice) * item.quantity;
      }

      orderItems.push({
        plant_id: plant.plant_id,
        quantity: item.quantity,
        unit_price: unitPrice,
        line_total: lineTotal,
      });
    }

    subtotal = Number(subtotal.toFixed(2));
    discountAmount = Number(discountAmount.toFixed(2));
    const shippingFee = subtotal >= 75 ? 0 : 8;
    const totalAmount = Number(
      (subtotal - discountAmount + shippingFee).toFixed(2),
    );

    const orderResult = await client.query(
      `INSERT INTO orders
        (user_id, shipping_address, subtotal, discount_amount, shipping_fee, total_amount)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        userId,
        shippingAddress,
        subtotal,
        discountAmount,
        shippingFee,
        totalAmount,
      ],
    );
    const order = orderResult.rows[0];

    for (const item of orderItems) {
      await client.query(
        `INSERT INTO order_items
          (order_id, plant_id, quantity, unit_price, line_total)
         VALUES ($1, $2, $3, $4, $5)`,
        [
          order.order_id,
          item.plant_id,
          item.quantity,
          item.unit_price,
          item.line_total,
        ],
      );
      await client.query(
        "UPDATE plants SET stock = stock - $1 WHERE plant_id = $2",
        [item.quantity, item.plant_id],
      );
    }

    await client.query("COMMIT");
    return findOrderById(order.order_id);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function findAllOrders() {
  const result = await pool.query(
    `${ORDER_SELECT}
     GROUP BY o.order_id, u.user_id
     ORDER BY o.order_date DESC`,
  );
  return result.rows;
}

export async function findOrdersByUser(userId) {
  const result = await pool.query(
    `${ORDER_SELECT}
     WHERE o.user_id = $1
     GROUP BY o.order_id, u.user_id
     ORDER BY o.order_date DESC`,
    [userId],
  );
  return result.rows;
}

export async function findOrderById(orderId) {
  const result = await pool.query(
    `${ORDER_SELECT}
     WHERE o.order_id = $1
     GROUP BY o.order_id, u.user_id`,
    [orderId],
  );
  return result.rows[0];
}

export async function updateOrderStatus(orderId, status) {
  const result = await pool.query(
    `UPDATE orders
     SET order_status = $2,
         delivered_at = CASE WHEN $2 = 'delivered' THEN COALESCE(delivered_at, CURRENT_TIMESTAMP) ELSE NULL END,
         notified_at = CASE WHEN $2 = 'delivered' THEN COALESCE(notified_at, CURRENT_TIMESTAMP) ELSE NULL END
     WHERE order_id = $1
     RETURNING order_id`,
    [orderId, status],
  );
  if (!result.rows[0]) return null;
  return findOrderById(orderId);
}
