import 'package:flutter/foundation.dart';
import '../models/product.dart';
import '../services/api_service.dart';

class ProductProvider with ChangeNotifier {
  List<Product> _products = [];
  bool _isLoading = false;
  String? _error;
  String _selectedCategory = 'all';
  String _searchQuery = '';
  String _sortBy = 'newest';
  bool _isGridView = true;

  List<Product> get products => _products;
  bool get isLoading => _isLoading;
  String? get error => _error;
  String get selectedCategory => _selectedCategory;
  String get searchQuery => _searchQuery;
  String get sortBy => _sortBy;
  bool get isGridView => _isGridView;

  final List<Map<String, String>> categories = [
    {'key': 'all', 'label': 'Tümü'},
    {'key': 'elektronik', 'label': 'Elektronik'},
    {'key': 'giyim', 'label': 'Giyim'},
    {'key': 'ev', 'label': 'Ev'},
    {'key': 'spor', 'label': 'Spor'},
    {'key': 'kitap', 'label': 'Kitap'},
  ];

  // Ürünleri getir
  Future<void> fetchProducts() async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      _products = await ApiService.getProducts(
        category: _selectedCategory,
        search: _searchQuery,
        sort: _sortBy,
      );
    } catch (e) {
      _error = e.toString();
    }

    _isLoading = false;
    notifyListeners();
  }

  // Kategori değiştir
  void setCategory(String category) {
    _selectedCategory = category;
    fetchProducts();
  }

  // Arama yap
  void setSearchQuery(String query) {
    _searchQuery = query;
    fetchProducts();
  }

  // Sıralama değiştir
  void setSortBy(String sort) {
    _sortBy = sort;
    fetchProducts();
  }

  // Görünüm değiştir (Grid/List)
  void toggleViewMode() {
    _isGridView = !_isGridView;
    notifyListeners();
  }

  // Yenile
  Future<void> refresh() async {
    await fetchProducts();
  }
}
