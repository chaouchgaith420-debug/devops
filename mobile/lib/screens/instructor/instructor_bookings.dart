import 'package:flutter/material.dart';
import '../../services/api_service.dart';

class InstructorBookings extends StatefulWidget {
  const InstructorBookings({super.key});

  @override
  State<InstructorBookings> createState() => _InstructorBookingsState();
}

class _InstructorBookingsState extends State<InstructorBookings> {
  List<dynamic> _bookings = [];

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final data = await ApiService.get('/bookings') as List;
    setState(() => _bookings = data);
  }

  Future<void> _update(String id, String status) async {
    await ApiService.patch('/bookings/$id', {'bookingStatus': status});
    _load();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Réservations')),
      body: RefreshIndicator(
        onRefresh: _load,
        child: ListView.builder(
          itemCount: _bookings.length,
          itemBuilder: (_, i) {
            final b = _bookings[i];
            return Card(
              margin: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
              child: Padding(
                padding: const EdgeInsets.all(12),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('${b['student']?['user']?['firstName']} ${b['student']?['user']?['lastName']}', style: const TextStyle(fontWeight: FontWeight.w600)),
                    Text('${b['preferredTime']} • ${b['duration']}h'),
                    if (b['status'] == 'PENDING')
                      Row(
                        children: [
                          Expanded(child: FilledButton(onPressed: () => _update(b['id'], 'CONFIRMED'), child: const Text('Accepter'))),
                          const SizedBox(width: 8),
                          Expanded(child: OutlinedButton(onPressed: () => _update(b['id'], 'REJECTED'), child: const Text('Refuser'))),
                        ],
                      )
                    else
                      Text(b['status'], style: const TextStyle(color: Colors.grey)),
                  ],
                ),
              ),
            );
          },
        ),
      ),
    );
  }
}
