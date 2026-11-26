import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'providers/auth_provider.dart';
import 'screens/login_screen.dart';
import 'screens/student/student_shell.dart';
import 'screens/instructor/instructor_shell.dart';

void main() {
  runApp(const AutoecoleApp());
}

class AutoecoleApp extends StatelessWidget {
  const AutoecoleApp({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider(
      create: (_) => AuthProvider()..init(),
      child: MaterialApp(
        title: 'Permi+',
        debugShowCheckedModeBanner: false,
        theme: ThemeData(
          colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF2563EB)),
          useMaterial3: true,
        ),
        home: const RootScreen(),
      ),
    );
  }
}

class RootScreen extends StatelessWidget {
  const RootScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Consumer<AuthProvider>(
      builder: (context, auth, _) {
        if (auth.loading) {
          return const Scaffold(body: Center(child: CircularProgressIndicator()));
        }
        if (auth.user == null) return const LoginScreen();
        if (auth.role == 'STUDENT') return const StudentShell();
        if (auth.role == 'INSTRUCTOR') return const InstructorShell();
        return const LoginScreen();
      },
    );
  }
}
