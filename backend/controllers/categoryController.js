const categoryModel = require("../models/categoryModel");

// @route  GET /api/categories
const getCategories = async (req, res, next) => {
  try {
    const categories = await categoryModel.getAllCategories();
    res.json(categories);
  } catch (error) {
    next(error);
  }
};

// @route  POST /api/categories
const createCategory = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Category name is required" });
    }
    const category = await categoryModel.createCategory(name.trim());
    res.status(201).json(category);
  } catch (error) {
    next(error);
  }
};

module.exports = { getCategories, createCategory };
