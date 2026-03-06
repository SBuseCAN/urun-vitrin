const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Ürün adı zorunludur'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Fiyat zorunludur'],
    min: [0, 'Fiyat 0\'dan küçük olamaz']
  },
  category: {
    type: String,
    enum: ['elektronik', 'giyim', 'ev', 'spor', 'kitap', 'diger'],
    default: 'diger'
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  imageUrl: {
    type: String,
    default: ''
  },
  inStock: {
    type: Boolean,
    default: true
  },
  oldPrice: {
    type: Number,
    default: null
  },
  description: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

// Indeksler
productSchema.index({ category: 1 });
productSchema.index({ name: 'text' });

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
