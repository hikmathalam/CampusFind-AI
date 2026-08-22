export type UserRole = 'student' | 'faculty' | 'staff' | 'security' | 'admin';

export interface CampusLocation {
  building: string;
  floor?: string;
  room?: string;
  areaDescription?: string;
  latitude?: number;
  longitude?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  studentOrStaffId: string;
  department?: string;
  phone?: string;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
  isVerified: boolean;
}
