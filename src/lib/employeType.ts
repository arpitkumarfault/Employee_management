// lib/types.ts
export type EmployeeStatus = 'Active' | 'On Leave' | 'Terminated';

export interface Employee {
  id: string;
  name: string;
  email: string;
  department:
  'Engineering'
  | 'Design'
  | 'HR'
  | 'Sales'
  | 'Finance'
  | 'Marketing'
  | 'Operations';
  role: string;
  location?: string;
  joinedAt?: string; // ISO date string
  avatar?: string;
  status: EmployeeStatus;
}
