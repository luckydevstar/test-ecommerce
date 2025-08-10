const Product = require('../models/productModel');
const asyncErrorHandler = require('../middlewares/helpers/asyncErrorHandler');
const ErrorHandler = require('../utils/errorHandler');

// GET /products  (supports ?category=Apparel)
exports.getAllProducts = asyncErrorHandler(async (req, res, next) => {
  const filter = {};
  if (req.query.category) filter.category = String(req.query.category);
  const products = await Product.find(filter).lean();

  res.status(200).json({
    success: true,
    products
  });
});

// GET /products/:id
exports.getProductDetails = asyncErrorHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id).lean();
  if (!product) return next(new ErrorHandler('Product Not Found', 404));

  res.status(200).json({
    success: true,
    product
  });
});

// POST /products (bonus)
exports.createProduct = asyncErrorHandler(async (req, res, next) => {
  const product = await Product.create(req.body);
  res.status(201).json({
    success: true,
    product
  });
});
