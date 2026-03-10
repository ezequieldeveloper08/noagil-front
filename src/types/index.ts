/* ─── User & Auth ─────────────────────────────────────────── */
export type UserRole = 'doctor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role: UserRole;
  clinicId?: string;
}

export interface Clinic {
  id: string;
  name: string;
  logoUrl?: string;
}

/* ─── Agendamento ────────────────────────────────────────── */
export type AppointmentStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export interface Appointment {
  id: string;
  patientName: string;
  patientPhone: string;
  date: string;
  time: string;
  serviceType: string;
  location: string;
  status: AppointmentStatus;
  notes?: string;
}

/* ─── Serviços & Procedimentos ───────────────────────────── */
export interface Service {
  id: string;
  name: string;
  duration: number; // minutes
  price?: number;
}

export interface Procedure {
  id: string;
  name: string;
  description?: string;
  price?: number;
}

export interface AppointmentType {
  id: string;
  name: string;
  color: string;
}

/* ─── Locais de Atendimento ──────────────────────────────── */
export interface AttendanceLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  phone?: string;
}

/* ─── Horários Semanais ──────────────────────────────────── */
export type Weekday = 'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday';

export interface TimeSlot {
  start: string;
  end: string;
}

export interface WeeklySchedule {
  [key: string]: { enabled: boolean; slots: TimeSlot[] };
}

/* ─── Chat ───────────────────────────────────────────────── */
export type MessageDirection = 'inbound' | 'outbound';

export interface ChatMessage {
  id: string;
  content: string;
  direction: MessageDirection;
  timestamp: string;
  read: boolean;
}

export interface ChatConversation {
  id: string;
  patientName: string;
  patientPhone: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  messages: ChatMessage[];
}

/* ─── Nav ────────────────────────────────────────────────── */
export interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  analyticsEvent?: string;
  badge?: number;
}

/* ─── Admin ──────────────────────────────────────────────── */
export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  clinicName?: string;
  createdAt: string;
  status: 'active' | 'inactive' | 'pending';
}
