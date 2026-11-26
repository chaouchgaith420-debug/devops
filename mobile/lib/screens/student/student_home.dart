import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../providers/auth_provider.dart';
import '../../services/api_service.dart';

class StudentHome extends StatefulWidget {
  const StudentHome({super.key});

  @override
  State<StudentHome> createState() => _StudentHomeState();
}

class _StudentHomeState extends State<StudentHome> {
  List<dynamic> _upcoming = [];
  List<dynamic> _payments = [];
  bool _loading = true;

  static const _typeLabels = {
    'CONDUITE': 'Conduite',
    'CODE': 'Code',
    'PARKING': 'Parking',
  };
  static const _typeColors = {
    'CONDUITE': Color(0xFF16A34A),
    'CODE': Color(0xFF7C3AED),
    'PARKING': Color(0xFFEA580C),
  };
  static const _typeIcons = {
    'CONDUITE': Icons.directions_car,
    'CODE': Icons.menu_book,
    'PARKING': Icons.local_parking,
  };

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    setState(() => _loading = true);
    try {
      final user = context.read<AuthProvider>().user!;
      final studentId = user['studentProfile']?['id'];

      final lessons = await ApiService.get('/lessons') as List;
      final upcoming = lessons
          .where((l) => l['status'] == 'SCHEDULED')
          .toList()
        ..sort((a, b) => (a['startTime'] ?? '').compareTo(b['startTime'] ?? ''));

      List payments = [];
      if (studentId != null) {
        payments = await ApiService.get('/payments/student/$studentId') as List;
      }

      if (!mounted) return;
      setState(() {
        _upcoming = upcoming;
        _payments = payments;
        _loading = false;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() => _loading = false);
    }
  }

  String _formatDate(String? iso) {
    if (iso == null) return '';
    final d = DateTime.tryParse(iso);
    if (d == null) return iso;
    const months = ['', 'janv', 'févr', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'];
    final hh = d.hour.toString().padLeft(2, '0');
    final mm = d.minute.toString().padLeft(2, '0');
    return '${d.day} ${months[d.month]} à $hh:$mm';
  }

  @override
  Widget build(BuildContext context) {
    final user = context.watch<AuthProvider>().user!;

    final totalDue = _payments.fold<double>(0, (s, p) => s + (p['amount'] ?? 0).toDouble());
    final totalPaid = _payments
        .where((p) => p['status'] == 'PAID')
        .fold<double>(0, (s, p) => s + (p['amount'] ?? 0).toDouble());
    final payProgress = totalDue > 0 ? (totalPaid / totalDue).clamp(0.0, 1.0) : 0.0;

    final next = _upcoming.isNotEmpty ? _upcoming.first : null;
    final others = _upcoming.length > 1 ? _upcoming.sublist(1) : [];

    return Scaffold(
      appBar: AppBar(title: const Text('Mon espace')),
      body: _loading
          ? const Center(child: CircularProgressIndicator())
          : RefreshIndicator(
              onRefresh: _load,
              child: ListView(
                padding: const EdgeInsets.all(16),
                children: [
                  Text('Bonjour, ${user['firstName']}',
                      style: const TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
                  const SizedBox(height: 16),

                  const Text('Prochaine séance',
                      style: TextStyle(fontSize: 18, fontWeight: FontWeight.w600)),
                  const SizedBox(height: 8),
                  if (next == null)
                    const Card(
                      child: Padding(
                        padding: EdgeInsets.all(24),
                        child: Text('Aucune séance planifiée', style: TextStyle(color: Colors.grey)),
                      ),
                    )
                  else
                    _nextSessionCard(next),

                  if (others.isNotEmpty) ...[
                    const SizedBox(height: 20),
                    const Text('À venir', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w600)),
                    const SizedBox(height: 8),
                    ...others.map(_smallSessionTile),
                  ],

                  const SizedBox(height: 20),
                  const Text('Progression du paiement',
                      style: TextStyle(fontSize: 18, fontWeight: FontWeight.w600)),
                  const SizedBox(height: 8),
                  _paymentCard(totalPaid, totalDue, payProgress),
                  const SizedBox(height: 24),
                ],
              ),
            ),
    );
  }

  Widget _nextSessionCard(dynamic l) {
    final type = l['type'] ?? 'CONDUITE';
    final color = _typeColors[type] ?? Colors.blue;
    final instr = l['instructor']?['user'];
    return Card(
      elevation: 2,
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                CircleAvatar(
                  backgroundColor: color.withOpacity(0.15),
                  child: Icon(_typeIcons[type] ?? Icons.event, color: color),
                ),
                const SizedBox(width: 12),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                  decoration: BoxDecoration(
                    color: color.withOpacity(0.15),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Text(_typeLabels[type] ?? type,
                      style: TextStyle(color: color, fontWeight: FontWeight.bold)),
                ),
              ],
            ),
            const SizedBox(height: 16),
            Row(
              children: [
                const Icon(Icons.calendar_today, size: 18, color: Colors.grey),
                const SizedBox(width: 8),
                Text(_formatDate(l['startTime']),
                    style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w600)),
              ],
            ),
            if (instr != null) ...[
              const SizedBox(height: 8),
              Row(
                children: [
                  const Icon(Icons.person, size: 18, color: Colors.grey),
                  const SizedBox(width: 8),
                  Text('${instr['firstName']} ${instr['lastName']}',
                      style: const TextStyle(fontSize: 15)),
                ],
              ),
            ],
          ],
        ),
      ),
    );
  }

  Widget _smallSessionTile(dynamic l) {
    final type = l['type'] ?? 'CONDUITE';
    final color = _typeColors[type] ?? Colors.blue;
    return Card(
      child: ListTile(
        leading: Icon(_typeIcons[type] ?? Icons.event, color: color),
        title: Text(_typeLabels[type] ?? type),
        subtitle: Text(_formatDate(l['startTime'])),
      ),
    );
  }

  Widget _paymentCard(double paid, double due, double progress) {
    final remaining = (due - paid).clamp(0, double.infinity);
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text('${paid.toStringAsFixed(0)} TND payés',
                    style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold, color: Color(0xFF16A34A))),
                Text('sur ${due.toStringAsFixed(0)} TND', style: const TextStyle(color: Colors.grey)),
              ],
            ),
            const SizedBox(height: 10),
            LinearProgressIndicator(
              value: progress,
              minHeight: 10,
              color: const Color(0xFF16A34A),
              backgroundColor: const Color(0xFFE5E7EB),
              borderRadius: BorderRadius.circular(5),
            ),
            const SizedBox(height: 10),
            Text(
              due == 0
                  ? 'Aucun paiement enregistré'
                  : remaining == 0
                      ? 'Tout est payé, félicitations !'
                      : 'Reste à payer : ${remaining.toStringAsFixed(0)} TND',
              style: const TextStyle(color: Colors.grey),
            ),
          ],
        ),
      ),
    );
  }
}
