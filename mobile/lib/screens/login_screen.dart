import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/auth_provider.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _email = TextEditingController(text: 'pierre.bernard@email.fr');
  final _password = TextEditingController(text: 'eleve123');
  bool _isInstructor = false;
  bool _loading = false;

  void _fillDemo(bool instructor) {
    setState(() {
      _isInstructor = instructor;
      if (instructor) {
        _email.text = 'moniteur@carthage.permiplus.tn';
        _password.text = 'moniteur123';
      } else {
        _email.text = 'pierre.bernard@email.fr';
        _password.text = 'eleve123';
      }
    });
  }

  Future<void> _login() async {
    setState(() => _loading = true);
    try {
      await context.read<AuthProvider>().login(_email.text, _password.text);
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(e.toString())));
      }
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(colors: [Color(0xFF2563EB), Color(0xFF1D4ED8)]),
        ),
        child: SafeArea(
          child: Column(
            children: [
              const SizedBox(height: 48),
              const Icon(Icons.directions_car, size: 64, color: Colors.white),
              const SizedBox(height: 16),
              const Text('Permi+', style: TextStyle(fontSize: 28, fontWeight: FontWeight.bold, color: Colors.white)),
              const SizedBox(height: 32),
              Expanded(
                child: Container(
                  padding: const EdgeInsets.all(24),
                  decoration: const BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
                  ),
                  child: Column(
                    children: [
                      Row(
                        children: [
                          Expanded(child: _roleBtn('Élève', !_isInstructor, () => _fillDemo(false))),
                          const SizedBox(width: 12),
                          Expanded(child: _roleBtn('Moniteur', _isInstructor, () => _fillDemo(true))),
                        ],
                      ),
                      const SizedBox(height: 24),
                      TextField(controller: _email, decoration: const InputDecoration(labelText: 'Email', border: OutlineInputBorder())),
                      const SizedBox(height: 16),
                      TextField(controller: _password, obscureText: true, decoration: const InputDecoration(labelText: 'Mot de passe', border: OutlineInputBorder())),
                      const SizedBox(height: 24),
                      SizedBox(
                        width: double.infinity,
                        child: FilledButton(
                          onPressed: _loading ? null : _login,
                          child: Text(_loading ? 'Connexion...' : 'Se connecter'),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _roleBtn(String label, bool active, VoidCallback onTap) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 12),
        decoration: BoxDecoration(
          color: active ? const Color(0xFF2563EB) : Colors.grey.shade100,
          borderRadius: BorderRadius.circular(12),
        ),
        child: Center(child: Text(label, style: TextStyle(fontWeight: FontWeight.w600, color: active ? Colors.white : Colors.grey))),
      ),
    );
  }
}
