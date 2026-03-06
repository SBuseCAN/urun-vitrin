const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');

const sampleProducts = [
  {
    name: 'Kablosuz Kulaklık',
    price: 299,
    oldPrice: 399,
    category: 'elektronik',
    rating: 4.5,
    imageUrl: 'https://picsum.photos/seed/headphones/400/400',
    inStock: true,
    description: 'Yüksek kaliteli ses ve uzun pil ömrü sunan kablosuz kulaklık'
  },
  {
    name: 'Akıllı Saat',
    price: 899,
    oldPrice: 1199,
    category: 'elektronik',
    rating: 4.2,
    imageUrl: 'https://picsum.photos/seed/smartwatch/400/400',
    inStock: true,
    description: 'Fitness takibi ve bildirim özellikleri ile akıllı saat'
  },
  {
    name: 'Spor Ayakkabı',
    price: 549,
    category: 'spor',
    rating: 4.8,
    imageUrl: 'https://picsum.photos/seed/sneakers/400/400',
    inStock: true,
    description: 'Hafif ve konforlu koşu ayakkabısı'
  },
  {
    name: 'Pamuklu T-Shirt',
    price: 89,
    oldPrice: 129,
    category: 'giyim',
    rating: 4.0,
    imageUrl: 'https://picsum.photos/seed/tshirt/400/400',
    inStock: true,
    description: '%100 pamuk, rahat kesim t-shirt'
  },
  {
    name: 'Yoga Matı',
    price: 159,
    category: 'spor',
    rating: 4.6,
    imageUrl: 'https://picsum.photos/seed/yogamat/400/400',
    inStock: true,
    description: 'Kaymaz yüzey, 6mm kalınlık yoga matı'
  },
  {
    name: 'Bluetooth Hoparlör',
    price: 449,
    oldPrice: 599,
    category: 'elektronik',
    rating: 4.3,
    imageUrl: 'https://picsum.photos/seed/speaker/400/400',
    inStock: true,
    description: 'Su geçirmez, taşınabilir bluetooth hoparlör'
  },
  {
    name: 'Kış Montu',
    price: 799,
    oldPrice: 999,
    category: 'giyim',
    rating: 4.7,
    imageUrl: 'https://picsum.photos/seed/jacket/400/400',
    inStock: false,
    description: 'Su ve rüzgar geçirmez kış montu'
  },
  {
    name: 'Dekoratif Yastık',
    price: 79,
    category: 'ev',
    rating: 4.1,
    imageUrl: 'https://picsum.photos/seed/pillow/400/400',
    inStock: true,
    description: 'Yumuşak dokulu dekoratif kırlent'
  },
  {
    name: 'LED Masa Lambası',
    price: 189,
    category: 'ev',
    rating: 4.4,
    imageUrl: 'https://picsum.photos/seed/lamp/400/400',
    inStock: true,
    description: 'Ayarlanabilir parlaklık, USB şarjlı masa lambası'
  },
  {
    name: 'Roman Seti',
    price: 249,
    oldPrice: 349,
    category: 'kitap',
    rating: 4.9,
    imageUrl: 'https://picsum.photos/seed/books/400/400',
    inStock: true,
    description: 'En çok satan 5 kitaplık roman seti'
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/urun_vitrin');
    console.log('✅ MongoDB bağlantısı başarılı');

    // Mevcut ürünleri sil
    await Product.deleteMany({});
    console.log('🗑️  Mevcut ürünler silindi');

    // Yeni ürünleri ekle
    const products = await Product.insertMany(sampleProducts);
    console.log(`✅ ${products.length} ürün başarıyla eklendi`);

    mongoose.connection.close();
    console.log('👋 Veritabanı bağlantısı kapatıldı');
  } catch (error) {
    console.error('❌ Hata:', error);
    process.exit(1);
  }
}

seedDatabase();
