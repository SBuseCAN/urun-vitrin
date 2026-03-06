import 'package:flutter/foundation.dart';
import '../models/user.dart';
import '../services/api_service.dart';

class AuthProvider with ChangeNotifier {
  User? _user;
  bool _isLoading = false;
  String? _error;
  bool _isAuthenticated = false;

  User? get user => _user;
  bool get isLoading => _isLoading;
  String? get error => _error;
  bool get isAuthenticated => _isAuthenticated;

  Future<bool> register(String name, String email, String password) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final response = await ApiService.register(name, email, password);
      _user = response.user;
      _isAuthenticated = true;
      _isLoading = false;
      notifyListeners();
      return true;
    } catch (e) {
      _error = e.toString().replaceAll('Exception: ', '');
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  Future<bool> login(String email, String password) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final response = await ApiService.login(email, password);
      _user = response.user;
      _isAuthenticated = true;
      _isLoading = false;
      notifyListeners();
      return true;
    } catch (e) {
      _error = e.toString().replaceAll('Exception: ', '');
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  void logout() {
    _user = null;
    _isAuthenticated = false;
    ApiService.logout();
    notifyListeners();
  }

  void clearError() {
    _error = null;
    notifyListeners();
  }

  Future<void> toggleFavorite(String productId) async {
    if (_user == null) return;
    
    try {
      await ApiService.toggleFavorite(productId);
      if (_user!.favorites.contains(productId)) {
        _user = User(
          id: _user!.id,
          name: _user!.name,
          email: _user!.email,
          avatar: _user!.avatar,
          favorites: _user!.favorites.where((id) => id != productId).toList(),
        );
      } else {
        _user = User(
          id: _user!.id,
          name: _user!.name,
          email: _user!.email,
          avatar: _user!.avatar,
          favorites: [..._user!.favorites, productId],
        );
      }
      notifyListeners();
    } catch (e) {
      // Handle error
    }
  }

  bool isFavorite(String productId) {
    return _user?.favorites.contains(productId) ?? false;
  }
}
