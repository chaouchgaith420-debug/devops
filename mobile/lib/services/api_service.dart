import 'dart:convert';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:http/http.dart' as http;

class ApiService {
  static const _baseUrl = 'http://localhost:8081/api';
  static const _storage = FlutterSecureStorage();

  static Future<String?> getToken() => _storage.read(key: 'token');

  static Future<void> setToken(String token) => _storage.write(key: 'token', value: token);

  static Future<void> clearToken() => _storage.delete(key: 'token');

  static Future<dynamic> get(String endpoint) => _request('GET', endpoint);

  static Future<dynamic> post(String endpoint, Map<String, dynamic> body) =>
      _request('POST', endpoint, body: body);

  static Future<dynamic> patch(String endpoint, Map<String, dynamic> body) =>
      _request('PATCH', endpoint, body: body);

  static Future<dynamic> _request(String method, String endpoint, {Map<String, dynamic>? body}) async {
    final token = await getToken();
    final headers = {
      'Content-Type': 'application/json',
      if (token != null) 'Authorization': 'Bearer $token',
    };
    final uri = Uri.parse('$_baseUrl$endpoint');
    final response = await switch (method) {
      'GET' => http.get(uri, headers: headers),
      'POST' => http.post(uri, headers: headers, body: jsonEncode(body)),
      'PATCH' => http.patch(uri, headers: headers, body: jsonEncode(body)),
      _ => throw Exception('Méthode non supportée'),
    };
    if (response.statusCode >= 400) {
      final err = jsonDecode(response.body);
      throw Exception(err['error'] ?? 'Erreur API');
    }
    if (response.body.isEmpty) return null;
    return jsonDecode(response.body);
  }
}
