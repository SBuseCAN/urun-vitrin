# Full-Stack Ürün Vitrin Mimarisi

MongoDB + Express.js + Flutter + React — Tüm bileşenler localhost üzerinde çalışır

## 📁 Proje Yapısı

```
mobil/
├── backend/           # Express.js REST API
│   ├── models/        # Mongoose şemaları
│   ├── routes/        # API endpoint'leri
│   ├── server.js      # Ana sunucu dosyası
│   └── seed.js        # Örnek veri ekleme scripti
├── flutter_app/       # Flutter Mobil Uygulama
│   ├── lib/
│   │   ├── models/    # Veri modelleri
│   │   ├── providers/ # State yönetimi
│   │   ├── screens/   # Ekranlar
│   │   ├── services/  # API servisleri
│   │   └── widgets/   # UI bileşenleri
│   └── pubspec.yaml
└── admin-panel/       # React Admin Panel
    ├── src/
    │   ├── App.tsx    # Ana bileşen
    │   └── index.css  # Stiller
    └── package.json
```

## 🚀 Kurulum ve Çalıştırma

### 1. Backend API (Express.js + MongoDB)

```bash
# MongoDB'nin çalıştığından emin olun (localhost:27017)

# Backend klasörüne gidin
cd backend

# Bağımlılıkları yükleyin
npm install

# Örnek verileri ekleyin
node seed.js

# Sunucuyu başlatın
npm run dev
```

API http://localhost:3000 adresinde çalışacak.

### 2. Flutter Mobil Uygulama

```bash
# Flutter klasörüne gidin
cd flutter_app

# Bağımlılıkları yükleyin
flutter pub get

# Uygulamayı çalıştırın
flutter run
```

**Not:** Android emülatör kullanıyorsanız API adresi `10.0.2.2:3000` olmalı. Fiziksel cihaz için bilgisayarınızın IP adresini kullanın.

### 3. React Admin Panel

```bash
# Admin panel klasörüne gidin
cd admin-panel

# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev
```

Admin panel http://localhost:5173 adresinde çalışacak.

## 📡 API Endpoint'leri

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| GET | /api/products | Tüm ürünleri listele |
| GET | /api/products/:id | Tek ürün getir |
| POST | /api/products | Yeni ürün ekle |
| PUT | /api/products/:id | Ürün güncelle |
| DELETE | /api/products/:id | Ürün sil |

### Örnek İstek

```bash
# Tüm ürünleri getir
curl http://localhost:3000/api/products

# Kategoriye göre filtrele
curl http://localhost:3000/api/products?category=elektronik

# Arama yap
curl http://localhost:3000/api/products?search=kulaklık

# Sıralama
curl http://localhost:3000/api/products?sort=price_asc
```

## 📦 Ürün Şeması

```javascript
{
  _id: ObjectId,
  name: String (required),
  price: Number (required),
  category: String (enum: elektronik, giyim, ev, spor, kitap, diger),
  rating: Number (0-5),
  imageUrl: String,
  inStock: Boolean,
  oldPrice: Number,
  description: String
}
```

## 🎨 Özellikler

### Flutter Mobil Uygulama
- ✅ Pull-to-refresh ile yenileme
- ✅ Kategori filtreleme
- ✅ Arama fonksiyonu
- ✅ Grid/List görünüm değiştirme
- ✅ Fiyat ve puan sıralama
- ✅ İndirim yüzdesi gösterimi
- ✅ Stok durumu etiketi
- ✅ Ürün detay sayfası
- ✅ Shimmer loading efekti

### React Admin Panel
- ✅ Dashboard istatistikleri
- ✅ Ürün CRUD işlemleri
- ✅ Modal form ile ekleme/düzenleme
- ✅ Silme onayı
- ✅ Responsive tasarım

## 🛠️ Teknolojiler

- **Database:** MongoDB + Mongoose ODM
- **Backend:** Express.js + Node.js
- **Mobile:** Flutter + Provider
- **Admin:** React + TypeScript + Vite
- **Styling:** CSS (Admin), Material Design (Flutter)
