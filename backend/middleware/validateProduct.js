// Basic server-side validation for creating/updating a product.
// Keeping this simple and explicit rather than pulling in a schema library.
const validateProduct = (req, res, next) => {
  const { name, price } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ message: "Product name is required" });
  }

  if (price === undefined || price === null || isNaN(price) || Number(price) < 0) {
    return res.status(400).json({ message: "Price must be a valid non-negative number" });
  }

  if (req.body.stock !== undefined && (isNaN(req.body.stock) || Number(req.body.stock) < 0)) {
    return res.status(400).json({ message: "Stock must be a valid non-negative number" });
  }

  next();
};

module.exports = validateProduct;
