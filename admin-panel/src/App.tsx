import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:3000/api'

interface Product {
  _id: string
  name: string
  price: number
  category: string
  rating: number
  imageUrl: string
  inStock: boolean
  oldPrice?: number
  description: string
}

interface ProductForm {
  name: string
  price: string
  category: string
  rating: string
  imageUrl: string
  inStock: boolean
  oldPrice: string
  description: string
}

const initialForm: ProductForm = {
  name: '',
  price: '',
  category: 'elektronik',
  rating: '0',
  imageUrl: '',
  inStock: true,
  oldPrice: '',
  description: ''
}

function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [form, setForm] = useState<ProductForm>(initialForm)

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${API_URL}/products`)
      setProducts(response.data.data)
    } catch (error) {
      console.error('Ürünler yüklenemedi:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const productData = {
      name: form.name,
      price: parseFloat(form.price),
      category: form.category,
      rating: parseFloat(form.rating),
      imageUrl: form.imageUrl,
      inStock: form.inStock,
      oldPrice: form.oldPrice ? parseFloat(form.oldPrice) : null,
      description: form.description
    }

    try {
      if (editingProduct) {
        await axios.put(`${API_URL}/products/${editingProduct._id}`, productData)
      } else {
        await axios.post(`${API_URL}/products`, productData)
      }
      fetchProducts()
      closeModal()
    } catch (error) {
      console.error('Ürün kaydedilemedi:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (window.confirm('Bu ürünü silmek istediğinizden emin misiniz?')) {
      try {
        await axios.delete(`${API_URL}/products/${id}`)
        fetchProducts()
      } catch (error) {
        console.error('Ürün silinemedi:', error)
      }
    }
  }

  const openEditModal = (product: Product) => {
    setEditingProduct(product)
    setForm({
      name: product.name,
      price: product.price.toString(),
      category: product.category,
      rating: product.rating.toString(),
      imageUrl: product.imageUrl,
      inStock: product.inStock,
      oldPrice: product.oldPrice?.toString() || '',
      description: product.description
    })
    setShowModal(true)
  }

  const openCreateModal = () => {
    setEditingProduct(null)
    setForm(initialForm)
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditingProduct(null)
    setForm(initialForm)
  }

  const stats = {
    total: products.length,
    inStock: products.filter(p => p.inStock).length,
    outOfStock: products.filter(p => !p.inStock).length,
    avgRating: products.length > 0 
      ? (products.reduce((sum, p) => sum + p.rating, 0) / products.length).toFixed(1)
      : '0'
  }

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <h1>🛍️ Admin Panel</h1>
        <nav>
          <ul>
            <li>
              <a href="#" className="active">
                📊 Dashboard
              </a>
            </li>
            <li>
              <a href="#">
                📦 Ürünler
              </a>
            </li>
            <li>
              <a href="#">
                📁 Kategoriler
              </a>
            </li>
            <li>
              <a href="#">
                ⚙️ Ayarlar
              </a>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <h2>Dashboard</h2>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Toplam Ürün</h3>
            <div className="value">{stats.total}</div>
          </div>
          <div className="stat-card">
            <h3>Stokta</h3>
            <div className="value">{stats.inStock}</div>
          </div>
          <div className="stat-card">
            <h3>Stok Dışı</h3>
            <div className="value">{stats.outOfStock}</div>
          </div>
          <div className="stat-card">
            <h3>Ortalama Puan</h3>
            <div className="value">⭐ {stats.avgRating}</div>
          </div>
        </div>

        {/* Products Table */}
        <div className="products-container">
          <div className="products-header">
            <h3>Ürün Listesi</h3>
            <button className="btn btn-primary" onClick={openCreateModal}>
              + Yeni Ürün
            </button>
          </div>

          {loading ? (
            <div className="loading">Yükleniyor...</div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <p>Henüz ürün eklenmemiş</p>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Resim</th>
                  <th>Ürün Adı</th>
                  <th>Fiyat</th>
                  <th>Kategori</th>
                  <th>Puan</th>
                  <th>Stok</th>
                  <th>İşlemler</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product._id}>
                    <td>
                      <img 
                        src={product.imageUrl || 'https://via.placeholder.com/50'} 
                        alt={product.name}
                        className="product-image"
                      />
                    </td>
                    <td>{product.name}</td>
                    <td>
                      <strong>₺{product.price}</strong>
                      {product.oldPrice && (
                        <span style={{ 
                          textDecoration: 'line-through', 
                          color: '#8b949e',
                          marginLeft: '8px',
                          fontSize: '0.875rem'
                        }}>
                          ₺{product.oldPrice}
                        </span>
                      )}
                    </td>
                    <td>
                      <span className="category-badge">{product.category}</span>
                    </td>
                    <td>⭐ {product.rating}</td>
                    <td>
                      <span className={`stock-badge ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
                        {product.inStock ? 'Stokta' : 'Stok Yok'}
                      </span>
                    </td>
                    <td>
                      <div className="actions">
                        <button 
                          className="btn btn-secondary"
                          onClick={() => openEditModal(product)}
                        >
                          Düzenle
                        </button>
                        <button 
                          className="btn btn-danger"
                          onClick={() => handleDelete(product._id)}
                        >
                          Sil
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>{editingProduct ? 'Ürün Düzenle' : 'Yeni Ürün Ekle'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Ürün Adı</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Fiyat (₺)</label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={e => setForm({ ...form, price: e.target.value })}
                    required
                    min="0"
                    step="0.01"
                  />
                </div>
                <div className="form-group">
                  <label>Eski Fiyat (₺)</label>
                  <input
                    type="number"
                    value={form.oldPrice}
                    onChange={e => setForm({ ...form, oldPrice: e.target.value })}
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Kategori</label>
                  <select
                    value={form.category}
                    onChange={e => setForm({ ...form, category: e.target.value })}
                  >
                    <option value="elektronik">Elektronik</option>
                    <option value="giyim">Giyim</option>
                    <option value="ev">Ev</option>
                    <option value="spor">Spor</option>
                    <option value="kitap">Kitap</option>
                    <option value="diger">Diğer</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Puan</label>
                  <input
                    type="number"
                    value={form.rating}
                    onChange={e => setForm({ ...form, rating: e.target.value })}
                    min="0"
                    max="5"
                    step="0.1"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Resim URL</label>
                <input
                  type="url"
                  value={form.imageUrl}
                  onChange={e => setForm({ ...form, imageUrl: e.target.value })}
                  placeholder="https://..."
                />
              </div>

              <div className="form-group">
                <label>Açıklama</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="form-group">
                <label className="checkbox-group">
                  <input
                    type="checkbox"
                    checked={form.inStock}
                    onChange={e => setForm({ ...form, inStock: e.target.checked })}
                  />
                  Stokta Var
                </label>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>
                  İptal
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingProduct ? 'Güncelle' : 'Ekle'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
