import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../providers/auth_provider.dart';
import '../../services/api_service.dart';

class InstructorHome extends StatefulWidget {
  const InstructorHome({super.key});

  @override
  State<InstructorHome> createState() => _InstructorHomeState();
}

class _InstructorHomeState extends State<InstructorHome> {
  List<dynamic> _todayLessons = [];
  int _pending = 0;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final lessons = await ApiService.get('/lessons') as List;
    final bookings = await ApiService.get('/bookings') as List;
    final today = DateTime.now().toIso8601String().substring(0, 10);
    setState(() {
      _todayLessons = lessons.where((l) => (l['startTime'] as String).startsWith(today) && l['status'] == 'SCHEDULED').toList();
      _pending = bookings.where((b) => b['status'] == 'PENDING').length;
    });
  }

  @override
  Widget build(BuildContext context) {
    final user = context.watch<AuthProvider>().user!;
    return Scaffold(
      appBar: AppBar(title: const Text('Accueil')),
      body: RefreshIndicator(
        onRefresh: _load,
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            Text('Bonjour, Mon. ${user['lastName']}', style: const TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            Row(
              children: [
                Expanded(child: _card('${_todayLessons.length}', 'Leçons aujourd\'hui')),
                const SizedBox(width: 12),
                Expanded(child: _card('$_pending', 'Réservations en attente', alert: _pending > 0)),
              ],
            ),
            const SizedBox(height: 24),
            const Text('Programme du jour', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w600)),
            ..._todayLessons.map((l) => Card(
              child: ListTile(
                title: Text('${l['student']?['user']?['firstName']} ${l['student']?['user']?['lastName']}'),
                subtitle: Text('${l['startTime']}'),
                trailing: Text('${l['hours']}h'),
              ),
            )),
          ],
        ),
      ),
    );
  }

  Widget _card(String value, String label, {bool alert = false}) => Card(
    color: alert ? Colors.amber.shade50 : null,
    child: Padding(
      padding: const EdgeInsets.all(16),
      child: Column(children: [
        Text(value, style: TextStyle(fontSize: 28, fontWeight: FontWeight.bold, color: alert ? Colors.orange : const Color(0xFF2563EB))),
        Text(label, textAlign: TextAlign.center, style: const TextStyle(fontSize: 12, color: Colors.grey)),
      ]),
    ),
  );
}
