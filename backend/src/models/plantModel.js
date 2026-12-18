import pool from "../config/db.js";

export async function createPlantsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS plants (
      plant_id VARCHAR(36) PRIMARY KEY DEFAULT gen_random_uuid()::text,
      common_name VARCHAR(100) NOT NULL,
      botanical_name VARCHAR(150) NOT NULL,
      description TEXT NOT NULL,
      category VARCHAR(50) NOT NULL,
      tag VARCHAR(50),
      price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
      discount_pct INT NOT NULL DEFAULT 0 CHECK (discount_pct BETWEEN 0 AND 100),
      stock INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
      light VARCHAR(10) NOT NULL CHECK (light IN ('Low', 'Medium', 'Bright')),
      size CHAR(1) NOT NULL CHECK (size IN ('S', 'M', 'L')),
      pet_safe BOOLEAN NOT NULL DEFAULT FALSE,
      image_urls TEXT NOT NULL DEFAULT '',
      is_active BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

const FIELDS = [
  "common_name",
  "botanical_name",
  "description",
  "category",
  "tag",
  "price",
  "discount_pct",
  "stock",
  "light",
  "size",
  "pet_safe",
  "image_urls",
];

const DEFAULTS = {
  tag: null,
  discount_pct: 0,
  stock: 0,
  pet_safe: false,
  image_urls: "",
};

const toValues = (plant) => FIELDS.map((f) => plant[f] ?? DEFAULTS[f]);

export async function findAllPlants() {
  const result = await pool.query(
    "SELECT * FROM plants WHERE is_active ORDER BY created_at DESC",
  );
  return result.rows;
}

export async function findPlantById(id) {
  const result = await pool.query(
    "SELECT * FROM plants WHERE plant_id = $1 AND is_active",
    [id],
  );
  return result.rows[0];
}

export async function createPlant(plant) {
  const placeholders = FIELDS.map((_, i) => `$${i + 1}`).join(", ");
  const result = await pool.query(
    `INSERT INTO plants (${FIELDS.join(", ")})
     VALUES (${placeholders})
     RETURNING *`,
    toValues(plant),
  );
  return result.rows[0];
}

export async function updatePlant(id, plant) {
  const sets = FIELDS.map((f, i) => `${f} = $${i + 1}`).join(", ");
  const result = await pool.query(
    `UPDATE plants SET ${sets}
     WHERE plant_id = $${FIELDS.length + 1} AND is_active
     RETURNING *`,
    [...toValues(plant), id],
  );
  return result.rows[0];
}

export async function deletePlant(id) {
  const result = await pool.query(
    "UPDATE plants SET is_active = FALSE WHERE plant_id = $1 AND is_active",
    [id],
  );
  return result.rowCount > 0;
}
