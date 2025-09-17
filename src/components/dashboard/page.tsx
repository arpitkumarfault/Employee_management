// /app/dashboard/page.tsx
import React from 'react';
import { Users, UserPlus, CalendarOff } from 'lucide-react';

import { StatCard } from '@/components/dashboard/StatCard';
import { DepartmentChart } from '@/components/dashboard/DepartmentChart';
import { EmployeeTable } from '@/components/dashboard/EmployeeTable';
import { Employee } from '@/lib/employeType';
// Note: RecentActivity component would be built similarly to the others.
// We'll focus on the main layout here.

// Mock Data - In a real app, you'd fetch this from an API
const mockEmployees: Employee[] = [
  { id: '1', name: 'Zoe Lee', email: 'zoe.lee@example.com', role: 'Frontend Developer', department: 'Engineering', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
  { id: '2', name: 'Alex Johnson', email: 'alex.j@example.com', role: 'Product Manager', department: 'Marketing', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026705d' },
  { id: '3', name: 'Jane Smith', email: 'jane.s@example.com', role: 'UI/UX Designer', department: 'Engineering', status: 'On Leave', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026706d' },
  { id: '4', name: 'Mike Brown', email: 'mike.b@example.com', role: 'Sales Lead', department: 'Sales', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026707d' },
  { id: '5', name: 'Chris Green', email: 'chris.g@example.com', role: 'DevOps Engineer', department: 'Engineering', status: 'Terminated', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026708d' },
];

export default function ManagerDashboardPage() {
  return (
    <main className="flex-1 space-y-6 bg-gray-100 dark:bg-gray-900 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Manager Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400">Welcome back! Here's an overview of your team.</p>
        </div>
        {/* You can add a Button component here for actions like "Add Employee" */}
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Employees" value="102" Icon={Users} />
        <StatCard title="New Hires (Month)" value="+5" Icon={UserPlus} />
        <StatCard title="On Leave" value="3" Icon={CalendarOff} />
        <StatCard title="Pending Approvals" value="2" Icon={Users} />
      </div>

      {/* Main Content Area */}
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
        {/* Employee Table takes up more space */}
        <div className="lg:col-span-2">
          <EmployeeTable employees={mockEmployees} />
        </div>
        
        {/* Chart and other widgets */}
        <div className="space-y-6">
          <DepartmentChart />
          {/* You could add the <RecentActivity /> component here */}
        </div>
      </div>
    </main>
  );
}
