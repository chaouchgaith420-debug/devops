import 'package:flutter/material.dart';
import '../../services/api_service.dart';

class InstructorSchedule extends StatefulWidget {
  const InstructorSchedule({super.key});

  @override
  State<InstructorSchedule> createState() => _InstructorScheduleState();
}

class _InstructorScheduleState extends State<InstructorSchedule> {
  List<dynamic> _lessons = [];

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final data = await ApiService.get('/lessons') as List;
    setState(() => _lessons = data);
  }

  Future<void> _complete(String id) async {
    await ApiService.patch('/lessons/$id/status', {'status': 'COMPLETED'});
    _load();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Planning')),
      body: RefreshIndicator(
        onRefresh: _load,
        child: ListView.builder(
          itemCount: _lessons.length,
          itemBuilder: (_, i) {
            final l = _lessons[i];
            return Card(
              margin: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
              child: ListTile(
                title: Text('${l['student']?['user']?['firstName']} ${l['student']?['user']?['lastName']}'),
                subtitle: Text('${l['startTime']} • ${l['status']}'),
                trailing: l['status'] == 'SCHEDULED'
                    ? FilledButton(onPressed: () => _complete(l['id']), child: const Text('Terminer'))
                    : null,
              ),
            );
          },
        ),
      ),
    );
  }
}
