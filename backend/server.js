const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const productRoutes = require('./routes/products');
const authRoutes = require('./routes/auth');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB bağlantısı
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/urun_vitrin')
  .then(() => console.log('✅ MongoDB bağlantısı başarılı'))
  .catch(err => console.error('❌ MongoDB bağlantı hatası:', err));

// Routes
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);

// Ana endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Ürün Vitrin API\'sine Hoş Geldiniz',
    endpoints: {
      'GET /api/products': 'Tüm ürünleri listele',
      'GET /api/products/:id': 'Tek ürün getir',
      'POST /api/products': 'Yeni ürün ekle',
      'PUT /api/products/:id': 'Ürün güncelle',
      'DELETE /api/products/:id': 'Ürün sil'
    }
  });
});

// Hata yakalama middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Sunucu hatası',
    error: err.message
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server http://localhost:${PORT} adresinde çalışıyor`);
});
