import 'package:flutter/foundation.dart';
import '../services/api_service.dart';

class AuthProvider extends ChangeNotifier {
  Map<String, dynamic>? _user;
  bool _loading = true;

  Map<String, dynamic>? get user => _user;
  bool get loading => _loading;
  String? get role => _user?['role'];

  Future<void> init() async {
    final token = await ApiService.getToken();
    if (token != null) {
      try {
        _user = await ApiService.get('/auth/me');
      } catch (_) {
        await ApiService.clearToken();
      }
    }
    _loading = false;
    notifyListeners();
  }

  Future<void> login(String email, String password) async {
    final res = await ApiService.post('/auth/login', {'email': email, 'password': password});
    await ApiService.setToken(res['token']);
    _user = res['user'];
    notifyListeners();
  }

  Future<void> logout() async {
    await ApiService.clearToken();
    _user = null;
    notifyListeners();
  }
}
