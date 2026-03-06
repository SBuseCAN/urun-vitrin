import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:flutter/foundation.dart' show kIsWeb;
import '../models/product.dart';
import '../models/user.dart';

class ApiService {
  // Web: localhost | Android Emulator: 10.0.2.2 | Physical: your IP
  static String get baseUrl {
    if (kIsWeb) {
      return 'http://localhost:3000/api';
    }
    // Fiziksel cihaz için bilgisayarın IP adresi
    return 'http://10.9.43.158:3000/api';
  }

  static String? _token;

  static void setToken(String? token) {
    _token = token;
  }

  static Map<String, String> get _headers {
    final headers = <String, String>{'Content-Type': 'application/json'};
    if (_token != null) {
      headers['Authorization'] = 'Bearer $_token';
    }
    return headers;
  }

  // ============ AUTH ============

  static Future<AuthResponse> register(String name, String email, String password) async {
    final response = await http.post(
      Uri.parse('$baseUrl/auth/register'),
      headers: _headers,
      body: json.encode({'name': name, 'email': email, 'password': password}),
    );

    final data = json.decode(response.body);
    if (response.statusCode == 201 && data['success']) {
      _token = data['data']['token'];
      return AuthResponse.fromJson(data['data']);
    }
    throw Exception(data['message'] ?? 'Kayıt başarısız');
  }

  static Future<AuthResponse> login(String email, String password) async {
    final response = await http.post(
      Uri.parse('$baseUrl/auth/login'),
      headers: _headers,
      body: json.encode({'email': email, 'password': password}),
    );

    final data = json.decode(response.body);
    if (response.statusCode == 200 && data['success']) {
      _token = data['data']['token'];
      return AuthResponse.fromJson(data['data']);
    }
    throw Exception(data['message'] ?? 'Giriş başarısız');
  }

  static Future<User> getProfile() async {
    final response = await http.get(
      Uri.parse('$baseUrl/auth/me'),
      headers: _headers,
    );

    final data = json.decode(response.body);
    if (response.statusCode == 200 && data['success']) {
      return User.fromJson(data['data']);
    }
    throw Exception(data['message'] ?? 'Profil alınamadı');
  }

  static Future<void> toggleFavorite(String productId) async {
    await http.post(
      Uri.parse('$baseUrl/auth/favorites/$productId'),
      headers: _headers,
    );
  }

  static Future<void> addToCart(String productId, {int quantity = 1}) async {
    await http.post(
      Uri.parse('$baseUrl/auth/cart'),
      headers: _headers,
      body: json.encode({'productId': productId, 'quantity': quantity}),
    );
  }

  static void logout() {
    _token = null;
  }

  // ============ PRODUCTS ============

  static Future<List<Product>> getProducts({
    String? category,
    String? search,
    String? sort,
  }) async {
    final queryParams = <String, String>{};
    if (category != null && category != 'all') {
      queryParams['category'] = category;
    }
    if (search != null && search.isNotEmpty) {
      queryParams['search'] = search;
    }
    if (sort != null) {
      queryParams['sort'] = sort;
    }

    final uri = Uri.parse('$baseUrl/products').replace(queryParameters: queryParams);
    final response = await http.get(uri, headers: _headers);

    if (response.statusCode == 200) {
      final data = json.decode(response.body);
      final List<dynamic> productsJson = data['data'];
      return productsJson.map((json) => Product.fromJson(json)).toList();
    }
    throw Exception('Ürünler yüklenemedi');
  }

  static Future<Product> getProduct(String id) async {
    final response = await http.get(
      Uri.parse('$baseUrl/products/$id'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      final data = json.decode(response.body);
      return Product.fromJson(data['data']);
    }
    throw Exception('Ürün bulunamadı');
  }
}
