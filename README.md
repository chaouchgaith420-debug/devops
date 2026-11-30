# AutoÉcole — Spring Boot + React + Flutter

Application complète de gestion d'auto-école.

## Stack technique

| Composant | Technologie | Port |
|-----------|-------------|------|
| API Backend | **Spring Boot 3** + JPA + H2 + JWT | 8082 |
| Tableau de bord | **React** + Vite + Tailwind | 5173 |
| Mobile | **Flutter** (élèves + moniteurs) | — |

## Fonctionnalités

- Gestion des élèves, moniteurs et véhicules
- Planning et réservation des leçons
- Suivi des paiements et heures de conduite
- Alertes et notifications
- Tableau de bord et rapports
- Apps mobiles Flutter pour élèves et moniteurs

## Prérequis

- Java 21
- Maven 3.8+
- Node.js 18+
- Flutter 3.x (pour le mobile)

## Démarrage

### 1. Backend Spring Boot
```bash
cd backend
mvn spring-boot:run
```
API : http://localhost:8082/api

### 2. Frontend React
```bash
cd frontend
npm install
npm run dev
```
Interface : http://localhost:5173

### 3. Mobile Flutter
```bash
cd mobile
flutter pub get
flutter run
```
> Sur appareil physique : modifier `lib/services/api_service.dart` avec l'IP de votre PC (`http://192.168.x.x:8082/api`).

## Comptes de démonstration

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Admin (web) | admin@autoecole.fr | admin123 |
| Moniteur (mobile) | jean.dupont@autoecole.fr | moniteur123 |
| Élève (mobile) | pierre.bernard@email.fr | eleve123 |

## Structure

```
autoecole/
├── backend/     # Spring Boot (Java)
├── frontend/    # React + Vite
└── mobile/      # Flutter
```

## API principale

- `POST /api/auth/login` — Connexion
- `GET /api/students` — Élèves
- `GET /api/lessons` — Planning
- `POST /api/bookings` — Réservations
- `GET /api/dashboard` — Tableau de bord
- `GET /api/reports` — Statistiques

## DevSecOps

Pipeline GitHub Actions : `.github/workflows/ci.yml`.

Il enchaine Gitleaks, `mvn clean package`, SpotBugs, SonarCloud, Hadolint, le build Docker, un test de l'image, Trivy, puis le push de l'image.

Secrets a creer dans GitHub (Settings, Secrets and variables, Actions) :

| Secret | Valeur |
|--------|--------|
| `DOCKERHUB_USERNAME` | nom d'utilisateur Docker Hub |
| `DOCKERHUB_TOKEN` | jeton d'acces Docker Hub |
| `SONAR_TOKEN` | jeton SonarCloud (nom conseille : `sonar-token`) |
| `SONAR_ORGANIZATION` | organisation SonarCloud |
| `SONAR_PROJECT_KEY` | cle du projet SonarCloud |

Image publiee : `<DOCKERHUB_USERNAME>/autoecole:latest`.

L'API de ce projet ecoute sur le port **8082** (le TP d'exemple utilise 8080).

```bash
cd backend
mvn clean package
java -jar target/autoecole-api-1.0.0.jar
```

Actuator : http://localhost:8082/actuator  
Metriques : http://localhost:8082/actuator/prometheus

Image Docker :

```bash
cd backend
docker build -t autoecole:latest .
docker run -p 8082:8082 autoecole:latest
```

Prometheus et Grafana :

```bash
cd monitoring
docker compose up -d
```

- Prometheus : http://localhost:9090
- Grafana : http://localhost:3001 (admin / admin)
- La source Prometheus est deja ajoutee (`http://prometheus:9090`)
- Le tableau JVM, CPU et HTTP est dans le dossier Autoecole
- L'application doit tourner sur la machine pour que Prometheus la collecte sur `host.docker.internal:8082`

Le dashboard Spring Boot 11378 est provisionne : http://127.0.0.1:3001/d/spring_boot_21/spring-boot-2-1-system-monitor
