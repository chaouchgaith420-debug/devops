const STORAGE_KEY = 'permiplus-local';

interface Person {
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
}

interface Student {
  id: string;
  licenseType: string;
  drivingHours: number;
  requiredHours: number;
  status: string;
  user: Person;
}

interface Instructor {
  id: string;
  user: Person;
}

interface Vehicle {
  id: string;
  brand: string;
  model: string;
  plateNumber: string;
  gearbox: string;
  status: string;
  year?: number;
}

interface Lesson {
  id: string;
  student?: Student;
  instructor?: Instructor;
  vehicleId?: string;
  startTime: string;
  endTime?: string;
  hours: number;
  type: string;
  status: string;
}

interface Booking {
  id: string;
  student?: Student;
  preferredTime: string;
  duration: number;
  status: string;
}

interface Payment {
  id: string;
  student?: Student;
  amount: number;
  status: string;
}

interface Notice {
  id: string;
  title: string;
  message: string;
  read: boolean;
}

interface School {
  id: string;
  name: string;
  city?: string;
  address?: string;
  phone?: string;
  email?: string;
  governorate?: string;
  status: 'ACTIVE' | 'SUSPENDED';
  adminCount: number;
  studentCount: number;
  instructorCount: number;
}

interface Db {
  students: Student[];
  instructors: Instructor[];
  vehicles: Vehicle[];
  lessons: Lesson[];
  bookings: Booking[];
  payments: Payment[];
  notifications: Notice[];
  schools: School[];
}

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function atHour(dayOffset: number, hour: number) {
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
}

function seed(): Db {
  const youssef: Student = {
    id: 'stu-youssef',
    licenseType: 'B',
    drivingHours: 8,
    requiredHours: 20,
    status: 'ACTIVE',
    user: { firstName: 'Youssef', lastName: 'Gharbi', email: 'eleve@permiplus.tn', phone: '+216 20 777 888' },
  };
  const lina: Student = {
    id: 'stu-lina',
    licenseType: 'B',
    drivingHours: 17,
    requiredHours: 20,
    status: 'ACTIVE',
    user: { firstName: 'Lina', lastName: 'Mansouri', email: 'lina@permiplus.tn', phone: '+216 55 010 203' },
  };
  const mehdi: Student = {
    id: 'stu-mehdi',
    licenseType: 'A',
    drivingHours: 4,
    requiredHours: 20,
    status: 'ACTIVE',
    user: { firstName: 'Mehdi', lastName: 'Khelifi', email: 'mehdi@permiplus.tn', phone: '+216 22 404 505' },
  };
  const karim: Instructor = {
    id: 'ins-karim',
    user: { firstName: 'Karim', lastName: 'Jebali', email: 'moniteur@carthage.permiplus.tn' },
  };
  const nour: Instructor = {
    id: 'ins-nour',
    user: { firstName: 'Nour', lastName: 'Chaabane', email: 'nour@carthage.permiplus.tn' },
  };

  return {
    students: [youssef, lina, mehdi],
    instructors: [karim, nour],
    vehicles: [
      { id: 'veh-clio', brand: 'Renault', model: 'Clio', plateNumber: '123 TU 456', gearbox: 'manual', status: 'AVAILABLE', year: 2022 },
      { id: 'veh-208', brand: 'Peugeot', model: '208', plateNumber: '789 TU 012', gearbox: 'manual', status: 'AVAILABLE', year: 2023 },
      { id: 'veh-i10', brand: 'Hyundai', model: 'i10', plateNumber: '345 TU 678', gearbox: 'automatic', status: 'AVAILABLE', year: 2021 },
    ],
    lessons: [
      { id: 'les-1', student: youssef, instructor: karim, startTime: atHour(0, 10), hours: 1, type: 'CONDUITE', status: 'SCHEDULED' },
      { id: 'les-2', student: lina, instructor: nour, startTime: atHour(1, 14), hours: 2, type: 'CODE', status: 'SCHEDULED' },
      { id: 'les-3', student: mehdi, instructor: karim, startTime: atHour(-2, 9), hours: 1, type: 'PARKING', status: 'COMPLETED' },
    ],
    bookings: [
      { id: 'bkg-1', student: youssef, preferredTime: 'Demain 09:00', duration: 1, status: 'PENDING' },
      { id: 'bkg-2', student: lina, preferredTime: 'Vendredi 16:00', duration: 2, status: 'CONFIRMED' },
    ],
    payments: [
      { id: 'pay-1', student: youssef, amount: 350, status: 'PAID' },
      { id: 'pay-2', student: lina, amount: 200, status: 'PAID' },
      { id: 'pay-3', student: mehdi, amount: 150, status: 'OVERDUE' },
    ],
    notifications: [
      { id: 'ntf-1', title: 'Réservation en attente', message: 'Youssef Gharbi a demandé une leçon demain à 09:00.', read: false },
      { id: 'ntf-2', title: 'Paiement en retard', message: 'Mehdi Khelifi a un solde de 150 TND en retard.', read: false },
      { id: 'ntf-3', title: 'Objectif proche', message: 'Lina Mansouri est à 17/20 heures de conduite.', read: true },
    ],
    schools: [
      {
        id: 'school-carthage',
        name: 'Auto-Ecole Carthage',
        city: 'Tunis',
        governorate: 'Tunis',
        address: '12 Avenue Habib Bourguiba, Tunis',
        phone: '+216 71 123 456',
        email: 'contact@carthage.permiplus.tn',
        status: 'ACTIVE',
        adminCount: 1,
        studentCount: 3,
        instructorCount: 2,
      },
      {
        id: 'school-medina',
        name: 'Auto-Ecole El Medina',
        city: 'Sfax',
        governorate: 'Sfax',
        address: '45 Avenue Farhat Hached, Sfax',
        phone: '+216 74 987 654',
        email: 'contact@medina.permiplus.tn',
        status: 'ACTIVE',
        adminCount: 1,
        studentCount: 0,
        instructorCount: 0,
      },
    ],
  };
}

function load(): Db {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Db;
  } catch {
    /* ignore broken storage */
  }
  const db = seed();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  return db;
}

function save(db: Db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function dashboard(db: Db) {
  const now = new Date();
  const startOfWeek = new Date(now);
  const mondayOffset = (now.getDay() + 6) % 7;
  startOfWeek.setDate(now.getDate() - mondayOffset);
  startOfWeek.setHours(0, 0, 0, 0);
  const weekEnd = new Date(startOfWeek.getTime() + 7 * 24 * 3600000);
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 1);

  const inRange = (iso: string, from: Date, to: Date) => {
    const t = new Date(iso);
    return t >= from && t < to;
  };

  const activeStudents = db.students.filter((s) => s.status === 'ACTIVE');
  const availableVehicles = db.vehicles.filter((v) => v.status === 'AVAILABLE').length;
  const pendingBookings = db.bookings.filter((b) => b.status === 'PENDING').length;
  const overduePayments = db.payments.filter((p) => p.status === 'OVERDUE').length;
  const revenueThisMonth = db.payments
    .filter((p) => p.status === 'PAID')
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);

  const alerts: { type: string; message: string }[] = [];
  if (pendingBookings > 0) alerts.push({ type: 'warning', message: `${pendingBookings} reservation(s) en attente` });
  if (overduePayments > 0) alerts.push({ type: 'danger', message: `${overduePayments} paiement(s) en retard` });
  activeStudents
    .filter((s) => s.drivingHours >= s.requiredHours * 0.8 && s.drivingHours < s.requiredHours)
    .forEach((s) => alerts.push({
      type: 'info',
      message: `${s.user.firstName} ${s.user.lastName} proche de l'objectif (${s.drivingHours}/${s.requiredHours}h)`,
    }));

  return {
    stats: {
      totalStudents: db.students.length,
      activeStudents: activeStudents.length,
      totalInstructors: db.instructors.length,
      totalVehicles: db.vehicles.length,
      availableVehicles,
      lessonsThisWeek: db.lessons.filter((l) => inRange(l.startTime, startOfWeek, weekEnd)).length,
      lessonsThisMonth: db.lessons.filter((l) => inRange(l.startTime, startOfMonth, monthEnd)).length,
      pendingBookings,
      overduePayments,
      revenueThisMonth,
    },
    upcomingLessons: db.lessons
      .filter((l) => l.status === 'SCHEDULED' && new Date(l.startTime) >= now)
      .sort((a, b) => +new Date(a.startTime) - +new Date(b.startTime))
      .slice(0, 5),
    alerts,
  };
}

function schoolStats(schools: School[]) {
  return {
    totalSchools: schools.length,
    activeSchools: schools.filter((s) => s.status === 'ACTIVE').length,
    suspendedSchools: schools.filter((s) => s.status === 'SUSPENDED').length,
    totalAdmins: schools.reduce((n, s) => n + s.adminCount, 0),
    totalInstructors: schools.reduce((n, s) => n + s.instructorCount, 0),
    totalStudents: schools.reduce((n, s) => n + s.studentCount, 0),
  };
}

function handle(method: string, path: string, body: Record<string, unknown> | undefined): unknown {
  const db = load();

  if (path === '/dashboard' || path === '/reports') return dashboard(db);
  if (method === 'GET' && path === '/students') return db.students;
  if (method === 'GET' && path === '/instructors') return db.instructors;
  if (method === 'GET' && path === '/vehicles') return db.vehicles;
  if (method === 'GET' && path === '/lessons') return db.lessons;
  if (method === 'GET' && path === '/bookings') return db.bookings;
  if (method === 'GET' && path === '/payments') return db.payments;
  if (method === 'GET' && path === '/notifications') return db.notifications;
  if (method === 'GET' && path === '/schools') return db.schools;
  if (method === 'GET' && path === '/schools/stats') return schoolStats(db.schools);

  if (method === 'POST' && path === '/students') {
    const student: Student = {
      id: uid(),
      licenseType: 'B',
      drivingHours: 0,
      requiredHours: 20,
      status: 'ACTIVE',
      user: {
        firstName: String(body?.firstName || ''),
        lastName: String(body?.lastName || ''),
        email: String(body?.email || ''),
        phone: String(body?.phone || ''),
      },
    };
    db.students.unshift(student);
    const school = db.schools.find((s) => s.id === 'school-carthage');
    if (school) school.studentCount += 1;
    save(db);
    return student;
  }

  if (method === 'POST' && path === '/vehicles') {
    const vehicle: Vehicle = {
      id: uid(),
      brand: String(body?.brand || ''),
      model: String(body?.model || ''),
      plateNumber: String(body?.plateNumber || ''),
      gearbox: String(body?.gearbox || 'manual'),
      status: 'AVAILABLE',
    };
    db.vehicles.unshift(vehicle);
    save(db);
    return vehicle;
  }

  if (method === 'POST' && path === '/lessons') {
    const lesson: Lesson = {
      id: uid(),
      student: db.students.find((s) => s.id === body?.studentId),
      instructor: db.instructors.find((i) => i.id === body?.instructorId),
      vehicleId: body?.vehicleId ? String(body.vehicleId) : undefined,
      startTime: String(body?.startTime || new Date().toISOString()),
      endTime: body?.endTime ? String(body.endTime) : undefined,
      hours: Number(body?.hours || 1),
      type: String(body?.type || 'CONDUITE'),
      status: 'SCHEDULED',
    };
    db.lessons.unshift(lesson);
    save(db);
    return lesson;
  }

  if (method === 'POST' && path === '/schools') {
    const school: School = {
      id: uid(),
      name: String(body?.name || 'Nouvelle auto-école'),
      city: String(body?.city || ''),
      governorate: String(body?.governorate || ''),
      address: String(body?.address || ''),
      phone: String(body?.phone || ''),
      email: String(body?.email || ''),
      status: 'ACTIVE',
      adminCount: 1,
      studentCount: 0,
      instructorCount: 0,
    };
    db.schools.unshift(school);
    save(db);
    return school;
  }

  const schoolAction = path.match(/^\/schools\/([^/]+)\/(suspend|activate)$/);
  if (method === 'PATCH' && schoolAction) {
    const school = db.schools.find((s) => s.id === schoolAction[1]);
    if (!school) throw new Error('Auto-école introuvable');
    school.status = schoolAction[2] === 'suspend' ? 'SUSPENDED' : 'ACTIVE';
    save(db);
    return school;
  }

  const lessonStatus = path.match(/^\/lessons\/([^/]+)\/status$/);
  if (method === 'PATCH' && lessonStatus) {
    const lesson = db.lessons.find((l) => l.id === lessonStatus[1]);
    if (!lesson) throw new Error('Leçon introuvable');
    const next = String(body?.status || 'COMPLETED');
    if (lesson.status !== 'COMPLETED' && next === 'COMPLETED' && lesson.type === 'CONDUITE' && lesson.student) {
      const student = db.students.find((s) => s.id === lesson.student?.id);
      if (student) student.drivingHours += lesson.hours || 1;
    }
    lesson.status = next;
    save(db);
    return lesson;
  }

  const bookingPatch = path.match(/^\/bookings\/([^/]+)$/);
  if (method === 'PATCH' && bookingPatch) {
    const booking = db.bookings.find((b) => b.id === bookingPatch[1]);
    if (!booking) throw new Error('Réservation introuvable');
    booking.status = String(body?.bookingStatus || body?.status || booking.status);
    save(db);
    return booking;
  }

  if (path === '/auth/login' || path === '/auth/me') {
    return {
      token: 'local',
      user: {
        id: 'admin-local',
        email: 'admin@carthage.permiplus.tn',
        role: 'ADMIN',
        firstName: 'Amine',
        lastName: 'Ben Salah',
        drivingSchool: { id: 'school-carthage', name: 'Auto-Ecole Carthage', city: 'Tunis', status: 'ACTIVE' },
      },
    };
  }

  throw new Error('Action indisponible en mode local');
}

export async function api<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const method = (options.method || 'GET').toUpperCase();
  const path = endpoint.split('?')[0];
  const body = options.body ? JSON.parse(String(options.body)) as Record<string, unknown> : undefined;
  return handle(method, path, body) as T;
}
