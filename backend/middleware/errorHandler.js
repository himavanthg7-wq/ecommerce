// Central place to handle errors so controllers can just call next(err)
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // MySQL duplicate entry error (e.g. unique category name)
  if (err.code === "ER_DUP_ENTRY") {
    return res.status(400).json({ message: "A record with that value already exists" });
  }

  res.status(err.statusCode || 500).json({
    message: err.message || "Something went wrong on the server",
  });
};

module.exports = errorHandler;
