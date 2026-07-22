const express = require("express");
const router = express.Router();
const validateProduct = require("../middleware/validateProduct");
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

router.route("/").get(getProducts).post(validateProduct, createProduct);

router
  .route("/:id")
  .get(getProductById)
  .put(validateProduct, updateProduct)
  .delete(deleteProduct);

module.exports = router;
