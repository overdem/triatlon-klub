export type UserRole = 'admin' | 'coach' | 'athlete' | 'parent';
export type AthleteLevel = 'beginner' | 'intermediate' | 'advanced' | 'elite';
export type Discipline = 'swim' | 'bike' | 'run' | 'strength' | 'brick' | 'rest';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'overdue';
export type EventType = 'race' | 'camp' | 'meeting' | 'social';

export interface Athlete {
  id: string;
  name: string;
  age: number;
  level: AthleteLevel;
  avatarInitials: string;
  color: string;
  disciplines: {
    swim: number;
    bike: number;
    run: number;
  };
  stats: {
    thisMonth: { swim: number; bike: number; run: number };
    attendance: number;
    attendanceRate: number;
    performance: number;
  };
  payment: {
    status: PaymentStatus;
    dueDate: string;
    amount: number;
  };
  coach: string;
}

export interface Payment {
  id: string;
  athleteName: string;
  athleteInitials: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: PaymentStatus;
  method?: string;
}

export interface Workout {
  id: string;
  date: string;
  discipline: Discipline;
  name: string;
  duration: number;
  distance?: number;
  rpe?: number;
  completed: boolean;
  notes?: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  type: EventType;
  location: string;
  registered?: boolean;
}

export interface Notification {
  id: string;
  type: 'payment' | 'workout' | 'attendance' | 'message' | 'event';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface DashboardStats {
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: string;
  color: string;
}
