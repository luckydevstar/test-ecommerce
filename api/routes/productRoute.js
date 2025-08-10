const express = require('express');
const {
  getAllProducts,
  getProductDetails,
  createProduct
} = require('../controllers/productController');
const { validateProduct } = require('../middlewares/validator');

const router = express.Router();

router.route('/products').get(getAllProducts).post(validateProduct, createProduct);
router.route('/products/:id').get(getProductDetails);

module.exports = router;
