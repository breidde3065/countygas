
import pg from 'pg';



const { Pool } = pg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 1,
  idleTimeoutMillis: 10000,
  connectionTimeoutMillis: 5000,
});

export const query = (text, params) => {
  return pool.query(text, params);
};


export async function getProducts() {
  const result = await query(
    'SELECT data FROM products ORDER BY updated_at DESC'
  );

  return result.rows.map((row) => row.data);
}

export async function getProduct(id) {
  const result = await query(
    'SELECT data FROM products WHERE id = $1',
    [id]
  );

  return result.rows[0]?.data ?? null;
}

export async function insertProduct(product) {
  await query(
    `INSERT INTO products (id, data)
     VALUES ($1, $2::jsonb)`,
    [product.id, JSON.stringify(product)]
  );

  return product;
}

export async function updateProduct(product) {
  await query(
    `UPDATE products
     SET data = $2::jsonb,
         updated_at = NOW()
     WHERE id = $1`,
    [product.id, JSON.stringify(product)]
  );

  return product;
}

export async function deleteProduct(id) {
  const result = await query(
    'DELETE FROM products WHERE id = $1',
    [id]
  );

  return result.rowCount > 0;
}


export async function getSettings() {
  const result = await query(
    'SELECT data FROM settings WHERE key = $1',
    ['main']
  );

  return result.rows[0]?.data ?? null;
}

export async function saveSettingsToDb(settings) {
  await query(
    `INSERT INTO settings (key, data)
     VALUES ($1, $2::jsonb)
     ON CONFLICT (key)
     DO UPDATE SET
       data = EXCLUDED.data,
       updated_at = NOW()`,
    ['main', JSON.stringify(settings)]
  );

  return settings;
}

export async function getOrders() {
  const result = await query(
    'SELECT data FROM orders ORDER BY created_at DESC'
  );

  return result.rows.map((row) => row.data);
}

export async function getOrderRefs() {
  const result = await query('SELECT ref FROM orders');
  return result.rows.map((row) => row.ref);
}

export async function getOrder(ref) {
  const result = await query(
    'SELECT data FROM orders WHERE ref = $1',
    [ref]
  );

  return result.rows[0]?.data ?? null;
}

export async function insertOrder(order) {
  await query(
    `INSERT INTO orders (ref, status, data)
     VALUES ($1, $2, $3::jsonb)`,
    [order.ref, order.status, JSON.stringify(order)]
  );

  return order;
}

export async function updateOrder(order) {
  await query(
    `UPDATE orders
     SET status = $2,
         data = $3::jsonb,
         updated_at = NOW()
     WHERE ref = $1`,
    [order.ref, order.status, JSON.stringify(order)]
  );

  return order;
}

/* ---------- reviews (the table creates itself the first time it is used) ---------- */
let reviewsReady;
const ensureReviews = () => (reviewsReady ??= query(
  `CREATE TABLE IF NOT EXISTS reviews (id TEXT PRIMARY KEY, status TEXT NOT NULL DEFAULT 'pending', data JSONB NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW())`
));

export async function insertReview(review) {
  await ensureReviews();
  await query('INSERT INTO reviews (id, status, data) VALUES ($1, $2, $3)', [review.id, review.status, review]);
}

export async function getReviews(status) {
  await ensureReviews();
  const result = status
    ? await query('SELECT id, status, data, created_at FROM reviews WHERE status = $1 ORDER BY created_at DESC LIMIT 100', [status])
    : await query('SELECT id, status, data, created_at FROM reviews ORDER BY created_at DESC LIMIT 300');
  return result.rows.map((r) => ({ ...r.data, id: r.id, status: r.status, createdAt: r.created_at }));
}

export async function setReviewStatus(id, status) {
  await ensureReviews();
  const result = await query('UPDATE reviews SET status = $2 WHERE id = $1', [id, status]);
  return result.rowCount > 0;
}

export async function deleteReview(id) {
  await ensureReviews();
  const result = await query('DELETE FROM reviews WHERE id = $1', [id]);
  return result.rowCount > 0;
}
