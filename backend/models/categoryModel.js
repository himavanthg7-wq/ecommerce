const { pool } = require("../config/db");

// Get all categories
const getAllCategories = async () => {
  const [rows] = await pool.query("SELECT * FROM categories ORDER BY name ASC");
  return rows;
};

// Get a single category by id
const getCategoryById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM categories WHERE id = ?", [id]);
  return rows[0];
};

// Create a new category
const createCategory = async (name) => {
  const [result] = await pool.query("INSERT INTO categories (name) VALUES (?)", [name]);
  return { id: result.insertId, name };
};

module.exports = { getAllCategories, getCategoryById, createCategory };
