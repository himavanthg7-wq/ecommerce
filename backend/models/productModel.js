const { pool } = require("../config/db");

// Fetches a paginated, filterable, searchable list of products.
// Joins with categories so we can return the category name alongside each product.
const getProducts = async ({ search, categoryId, minPrice, maxPrice, page, limit }) => {
  const conditions = [];
  const params = [];

  if (search) {
    conditions.push("(p.name LIKE ? OR p.description LIKE ?)");
    params.push(`%${search}%`, `%${search}%`);
  }

  if (categoryId) {
    conditions.push("p.category_id = ?");
    params.push(categoryId);
  }

  if (minPrice) {
    conditions.push("p.price >= ?");
    params.push(minPrice);
  }

  if (maxPrice) {
    conditions.push("p.price <= ?");
    params.push(maxPrice);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  // Count total matching rows first (for pagination metadata)
  const [countRows] = await pool.query(
    `SELECT COUNT(*) AS total FROM products p ${whereClause}`,
    params
  );
  const total = countRows[0].total;

  const offset = (page - 1) * limit;

  const [rows] = await pool.query(
    `SELECT p.id, p.name, p.description, p.price, p.stock, p.category_id,
            c.name AS category_name, p.created_at
     FROM products p
     LEFT JOIN categories c ON p.category_id = c.id
     ${whereClause}
     ORDER BY p.created_at DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );

  return { rows, total };
};

const getProductById = async (id) => {
  const [rows] = await pool.query(
    `SELECT p.id, p.name, p.description, p.price, p.stock, p.category_id,
            c.name AS category_name, p.created_at
     FROM products p
     LEFT JOIN categories c ON p.category_id = c.id
     WHERE p.id = ?`,
    [id]
  );
  return rows[0];
};

const createProduct = async ({ name, description, price, stock, category_id }) => {
  const [result] = await pool.query(
    `INSERT INTO products (name, description, price, stock, category_id)
     VALUES (?, ?, ?, ?, ?)`,
    [name, description || "", price, stock || 0, category_id || null]
  );
  return getProductById(result.insertId);
};

const updateProduct = async (id, { name, description, price, stock, category_id }) => {
  await pool.query(
    `UPDATE products
     SET name = ?, description = ?, price = ?, stock = ?, category_id = ?
     WHERE id = ?`,
    [name, description, price, stock, category_id, id]
  );
  return getProductById(id);
};

const deleteProduct = async (id) => {
  const [result] = await pool.query("DELETE FROM products WHERE id = ?", [id]);
  return result.affectedRows > 0;
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
