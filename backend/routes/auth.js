const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-change-in-production';

// JWT Token oluştur
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: '7d' });
};

// Auth middleware
const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
      return res.status(401).json({ success: false, message: 'Yetkilendirme gerekli' });
    }
    
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');
    
    if (!user) {
      return res.status(401).json({ success: false, message: 'Kullanıcı bulunamadı' });
    }
    
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: 'Geçersiz token' });
  }
};

// POST /api/auth/register - Kayıt ol
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Email kontrolü
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Bu e-posta adresi zaten kullanılıyor'
      });
    }

    // Kullanıcı oluştur
    const user = await User.create({ name, email, password });
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'Kayıt başarılı',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar
        },
        token
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Kayıt başarısız',
      error: error.message
    });
  }
});

// POST /api/auth/login - Giriş yap
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Kullanıcı bul
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'E-posta veya şifre hatalı'
      });
    }

    // Şifre kontrolü
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'E-posta veya şifre hatalı'
      });
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      message: 'Giriş başarılı',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          avatar: user.avatar
        },
        token
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Giriş başarısız',
      error: error.message
    });
  }
});

// GET /api/auth/me - Kullanıcı bilgileri
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-password')
      .populate('favorites')
      .populate('cart.product');
    
    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Kullanıcı bilgileri alınamadı',
      error: error.message
    });
  }
});

// PUT /api/auth/profile - Profil güncelle
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, avatar } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, avatar },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({
      success: true,
      message: 'Profil güncellendi',
      data: user
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Profil güncellenemedi',
      error: error.message
    });
  }
});

// POST /api/auth/favorites/:productId - Favorilere ekle/çıkar
router.post('/favorites/:productId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const productId = req.params.productId;
    
    const index = user.favorites.indexOf(productId);
    if (index > -1) {
      user.favorites.splice(index, 1);
    } else {
      user.favorites.push(productId);
    }
    
    await user.save();
    
    res.json({
      success: true,
      message: index > -1 ? 'Favorilerden çıkarıldı' : 'Favorilere eklendi',
      data: user.favorites
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'İşlem başarısız',
      error: error.message
    });
  }
});

// POST /api/auth/cart - Sepete ekle
router.post('/cart', auth, async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const user = await User.findById(req.user._id);
    
    const existingItem = user.cart.find(
      item => item.product.toString() === productId
    );
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      user.cart.push({ product: productId, quantity });
    }
    
    await user.save();
    await user.populate('cart.product');
    
    res.json({
      success: true,
      message: 'Sepete eklendi',
      data: user.cart
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Sepete eklenemedi',
      error: error.message
    });
  }
});

// DELETE /api/auth/cart/:productId - Sepetten çıkar
router.delete('/cart/:productId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.cart = user.cart.filter(
      item => item.product.toString() !== req.params.productId
    );
    await user.save();
    
    res.json({
      success: true,
      message: 'Sepetten çıkarıldı',
      data: user.cart
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Sepetten çıkarılamadı',
      error: error.message
    });
  }
});

module.exports = router;
module.exports.auth = auth;
