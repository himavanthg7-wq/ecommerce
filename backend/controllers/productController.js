const productModel = require("../models/productModel");

// @route  GET /api/products
// Query params: search, categoryId, minPrice, maxPrice, page, limit
const getProducts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 8;

    const { rows, total } = await productModel.getProducts({
      search: req.query.search || "",
      categoryId: req.query.categoryId || null,
      minPrice: req.query.minPrice || null,
      maxPrice: req.query.maxPrice || null,
      page,
      limit,
    });

    res.json({
      products: rows,
      page,
      totalPages: Math.ceil(total / limit),
      totalProducts: total,
    });
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/products/:id
const getProductById = async (req, res, next) => {
  try {
    const product = await productModel.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
};

// @route  POST /api/products
const createProduct = async (req, res, next) => {
  try {
    const product = await productModel.createProduct(req.body);
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

// @route  PUT /api/products/:id
const updateProduct = async (req, res, next) => {
  try {
    const existing = await productModel.getProductById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "Product not found" });
    }

    const updated = await productModel.updateProduct(req.params.id, {
      name: req.body.name ?? existing.name,
      description: req.body.description ?? existing.description,
      price: req.body.price ?? existing.price,
      stock: req.body.stock ?? existing.stock,
      category_id: req.body.category_id ?? existing.category_id,
    });

    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// @route  DELETE /api/products/:id
const deleteProduct = async (req, res, next) => {
  try {
    const deleted = await productModel.deleteProduct(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
