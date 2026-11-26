import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../providers/auth_provider.dart';

class StudentProfile extends StatelessWidget {
  const StudentProfile({super.key});

  @override
  Widget build(BuildContext context) {
    final user = context.watch<AuthProvider>().user!;

    return Scaffold(
      appBar: AppBar(title: const Text('Profil')),
      body: Center(
        child: Column(
          children: [
            const SizedBox(height: 32),
            CircleAvatar(radius: 40, child: Text('${user['firstName'][0]}${user['lastName'][0]}', style: const TextStyle(fontSize: 24))),
            const SizedBox(height: 12),
            Text('${user['firstName']} ${user['lastName']}', style: const TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
            Text(user['email'], style: const TextStyle(color: Colors.grey)),
            if (user['phone'] != null) ...[
              const SizedBox(height: 4),
              Text(user['phone'], style: const TextStyle(color: Colors.grey)),
            ],
            const SizedBox(height: 32),
            TextButton.icon(
              onPressed: () => context.read<AuthProvider>().logout(),
              icon: const Icon(Icons.logout, color: Colors.red),
              label: const Text('Déconnexion', style: TextStyle(color: Colors.red)),
            ),
          ],
        ),
      ),
    );
  }
}
