class User {
  final String id;
  final String name;
  final String email;
  final String avatar;
  final List<String> favorites;

  User({
    required this.id,
    required this.name,
    required this.email,
    this.avatar = '',
    this.favorites = const [],
  });

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['_id'] ?? json['id'] ?? '',
      name: json['name'] ?? '',
      email: json['email'] ?? '',
      avatar: json['avatar'] ?? '',
      favorites: json['favorites'] != null
          ? List<String>.from(json['favorites'].map((f) => f is String ? f : f['_id']))
          : [],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'email': email,
      'avatar': avatar,
      'favorites': favorites,
    };
  }
}

class AuthResponse {
  final User user;
  final String token;

  AuthResponse({required this.user, required this.token});

  factory AuthResponse.fromJson(Map<String, dynamic> json) {
    return AuthResponse(
      user: User.fromJson(json['user']),
      token: json['token'],
    );
  }
}
