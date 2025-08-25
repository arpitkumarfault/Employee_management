// lib/types.ts
export type EmployeeStatus = 'Active' | 'On Leave' | 'Exited';

export interface Employee {
  id: string;
  name: string;
  email: string;
  department:
    | 'Engineering'
    | 'Design'
    | 'HR'
    | 'Sales'
    | 'Finance'
    | 'Operations';
  role: string;
  location: string;
  joinedAt: string; // ISO date string
  status: EmployeeStatus;
}
