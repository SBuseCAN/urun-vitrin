class Product {
  final String id;
  final String name;
  final double price;
  final String category;
  final double rating;
  final String imageUrl;
  final bool inStock;
  final double? oldPrice;
  final String description;

  Product({
    required this.id,
    required this.name,
    required this.price,
    required this.category,
    required this.rating,
    required this.imageUrl,
    required this.inStock,
    this.oldPrice,
    required this.description,
  });

  factory Product.fromJson(Map<String, dynamic> json) {
    return Product(
      id: json['_id'] ?? '',
      name: json['name'] ?? '',
      price: (json['price'] ?? 0).toDouble(),
      category: json['category'] ?? 'diger',
      rating: (json['rating'] ?? 0).toDouble(),
      imageUrl: json['imageUrl'] ?? '',
      inStock: json['inStock'] ?? true,
      oldPrice: json['oldPrice'] != null ? (json['oldPrice']).toDouble() : null,
      description: json['description'] ?? '',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'name': name,
      'price': price,
      'category': category,
      'rating': rating,
      'imageUrl': imageUrl,
      'inStock': inStock,
      'oldPrice': oldPrice,
      'description': description,
    };
  }

  // İndirim yüzdesini hesapla
  int? get discountPercentage {
    if (oldPrice != null && oldPrice! > price) {
      return (((oldPrice! - price) / oldPrice!) * 100).round();
    }
    return null;
  }
}
