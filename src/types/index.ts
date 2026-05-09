export type Status = 'available' | 'in_use' | 'maintenance' | 'retired';
export type TicketStatus = 'pending' | 'in_progress' | 'resolved' | 'closed';
export type Priority = 'low' | 'medium' | 'high' | 'critical';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'technician' | 'user';
  department_id: string;
}

export interface Department {
  id: string;
  name: string;
}

export interface Equipment {
  id: string;
  type: string;
  status: Status;
  model_desc: string;
  serial_number: string;
  department_id: string;
  assigned_user_id?: string;
  acquisition_date: string;
  value: number;
}

export interface Ticket {
  id: string;
  subject: string;
  description: string;
  category: string;
  priority: Priority;
  status: TicketStatus;
  equipment_id?: string;
  requester_id: string;
  assignee_id?: string;
  created_at: string;
  updated_at: string;
}

export const _typesLoaded = true;
