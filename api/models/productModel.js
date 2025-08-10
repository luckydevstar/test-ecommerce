const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please enter product name'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Please enter product description']
    },
    category: {
      type: String,
      required: [true, 'Please enter product category'],
      index: true
    },
    price: {
      type: Number,
      required: [true, 'Please enter product price'],
      min: 0
    },
    // optional fields you can keep if your test data has them
    imageUrl: { type: String, default: '' },
    brand: { type: String, default: '' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
