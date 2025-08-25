// app/(dashboard)/dashboard/page.tsx
'use client';

import React, { useMemo, useState } from 'react';

// ---------- Theme (from theme.ts) ----------
const theme = {
  colors: {
    primary: '#0F172A',   // Deep Navy Blue (background)
    secondary: '#6D28D9', // Vivid Purple (buttons, highlights)
    tertiary: '#E0E7FF',  // Light Text (white-blue)
    fourth: '#1E293B',    // Dark Card/Input background
    accent: '#3B82F6',    // Bright Blue (accents, icons, hover)
  },
};

// ---------- Types ----------
type EmployeeStatus = 'Active' | 'On Leave' | 'Exited';
type Department = 'Engineering' | 'Design' | 'HR' | 'Sales' | 'Finance' | 'Operations';

type Employee = {
  id: string;
  name: string;
  email: string;
  department: Department;
  role: string;
  location: string;
  joinedAt: string; // ISO date string
  status: EmployeeStatus;
};

type FilterState = {
  query: string;
  department: 'All' | Department;
  status: 'All' | EmployeeStatus;
};

// ---------- Mock Data ----------
const EMPLOYEES_SEED: Employee[] = [
  {
    id: 'EMP-1001',
    name: 'Ava Thompson',
    email: 'ava.thompson@acme.com',
    department: 'Engineering',
    role: 'Frontend Engineer',
    location: 'Bengaluru',
    joinedAt: '2024-03-12',
    status: 'Active',
  },
  {
    id: 'EMP-1002',
    name: 'Noah Patel',
    email: 'noah.patel@acme.com',
    department: 'Design',
    role: 'Product Designer',
    location: 'Mumbai',
    joinedAt: '2023-11-01',
    status: 'On Leave',
  },
  {
    id: 'EMP-1003',
    name: 'Mia Sharma',
    email: 'mia.sharma@acme.com',
    department: 'HR',
    role: 'HR Business Partner',
    location: 'Remote',
    joinedAt: '2022-06-21',
    status: 'Active',
  },
  {
    id: 'EMP-1004',
    name: 'Liam Verma',
    email: 'liam.verma@acme.com',
    department: 'Sales',
    role: 'Account Executive',
    location: 'Delhi',
    joinedAt: '2025-01-09',
    status: 'Active',
  },
  {
    id: 'EMP-1005',
    name: 'Ishaan Gupta',
    email: 'ishaan.gupta@acme.com',
    department: 'Engineering',
    role: 'Backend Engineer',
    location: 'Hyderabad',
    joinedAt: '2024-07-18',
    status: 'Exited',
  },
];

// ---------- Utilities ----------
function clsx(...args: Array<string | false | null | undefined>) {
  return args.filter(Boolean).join(' ');
}

function icon(cls = '') {
  return { className: `h-4 w-4 ${cls}`, 'aria-hidden': true } as any;
}

function exportCSV(rows: Employee[]) {
  const headers = ['ID', 'Name', 'Email', 'Department', 'Role', 'Location', 'JoinedAt', 'Status'];
  const body = rows.map((e) =>
    [e.id, e.name, e.email, e.department, e.role, e.location, e.joinedAt, e.status].map(csvEscape).join(',')
  );
  const csv = [headers.join(','), ...body].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'employees.csv';
  a.click();
  URL.revokeObjectURL(url);
}

function csvEscape(val: string | number | boolean) {
  const s = String(val);
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

// ---------- UI Primitives (theme-aware) ----------
function Surface(props: React.HTMLAttributes<HTMLDivElement>) {
  const { className, style, ...rest } = props;
  return (
    <div
      className={clsx('rounded-xl border shadow-sm', className)}
      style={{
        backgroundColor: theme.colors.fourth,
        borderColor: 'rgba(255,255,255,0.06)',
        ...style,
      }}
      {...rest}
    />
  );
}

function CardHeader({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={clsx('p-4 md:p-5 border-b', className)}
      style={{ borderColor: 'rgba(255,255,255,0.06)' }}
    >
      {children}
    </div>
  );
}

function CardTitle({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <h3 className={clsx('text-base md:text-lg font-semibold', className)} style={{ color: theme.colors.tertiary }}>
      {children}
    </h3>
  );
}

function CardContent({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={clsx('p-4 md:p-5', className)}>{children}</div>;
}

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
function Button({
  variant = 'primary',
  className,
  style,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  const base =
    'inline-flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';
  const styles =
    variant === 'primary'
      ? {
          backgroundColor: theme.colors.secondary,
          color: 'white',
          border: '1px solid rgba(255,255,255,0.08)',
        }
      : variant === 'secondary'
      ? {
          backgroundColor: 'transparent',
          color: theme.colors.tertiary,
          border: `1px solid ${theme.colors.accent}33`,
        }
      : {
          backgroundColor: 'transparent',
          color: theme.colors.tertiary,
          border: '1px solid transparent',
        };

  const hover =
    variant === 'primary'
      ? { backgroundColor: '#5b21b6' } // darker purple
      : variant === 'secondary'
      ? { backgroundColor: 'rgba(59,130,246,0.08)' } // accent wash
      : { backgroundColor: 'rgba(255,255,255,0.06)' };

  return (
    <button
      className={clsx(base, className)}
      onMouseEnter={(e) => Object.assign((e.currentTarget as HTMLButtonElement).style, hover)}
      onMouseLeave={(e) => Object.assign((e.currentTarget as HTMLButtonElement).style, styles)}
      style={{ ...styles, ...style }}
      {...props}
    />
  );
}

function Badge({
  children,
  intent = 'default',
}: {
  children: React.ReactNode;
  intent?: 'default' | 'success' | 'warning' | 'danger';
}) {
  const map = {
    default: { bg: 'rgba(255,255,255,0.08)', fg: theme.colors.tertiary },
    success: { bg: 'rgba(34,197,94,0.18)', fg: '#86efac' }, // green-300
    warning: { bg: 'rgba(234,179,8,0.18)', fg: '#fde68a' }, // yellow-200
    danger: { bg: 'rgba(239,68,68,0.18)', fg: '#fca5a5' },  // red-300
  }[intent];

  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold"
      style={{ backgroundColor: map.bg, color: map.fg }}
    >
      {children}
    </span>
  );
}

function KPI({
  title,
  value,
  sub,
  icon: Icon,
  gradFrom,
  gradTo,
}: {
  title: string;
  value: string | number;
  sub?: string;
  icon?: React.ReactNode;
  gradFrom: string;
  gradTo: string;
}) {
  return (
    <Surface className="relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `linear-gradient(135deg, ${gradFrom} 0%, ${gradTo} 100%)`,
        }}
      />
      <div className="relative">
        <CardHeader className="flex items-center justify-between">
          <CardTitle>{title}</CardTitle>
          <div className="rounded-lg p-2" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}>
            {Icon}
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-3xl md:text-4xl font-bold" style={{ color: 'white' }}>
            {value}
          </div>
          {sub && (
            <div className="mt-1 text-xs" style={{ color: 'rgba(226,232,240,0.8)' }}>
              {sub}
            </div>
          )}
        </CardContent>
      </div>
    </Surface>
  );
}

function ChartPlaceholder({ title }: { title: string }) {
  return (
    <div
      className="flex h-64 items-center justify-center rounded-xl border border-dashed text-sm"
      style={{ borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(226,232,240,0.6)' }}
    >
      {title} (Integrate charts later)
    </div>
  );
}

// ---------- Page ----------
const DEPARTMENTS: Array<'All' | Department> = [
  'All',
  'Engineering',
  'Design',
  'HR',
  'Sales',
  'Finance',
  'Operations',
];
const STATUSES: Array<'All' | EmployeeStatus> = ['All', 'Active', 'On Leave', 'Exited'];

export default function Page() {
  const [filters, setFilters] = useState<FilterState>({
    query: '',
    department: 'All',
    status: 'All',
  });

  const filtered = useMemo(() => {
    return EMPLOYEES_SEED.filter((e) => {
      const q = filters.query.trim().toLowerCase();
      const matchQuery =
        !q ||
        e.name.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.role.toLowerCase().includes(q) ||
        e.id.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q);
      const matchDept = filters.department === 'All' || e.department === filters.department;
      const matchStatus = filters.status === 'All' || e.status === filters.status;
      return matchQuery && matchDept && matchStatus;
    });
  }, [filters]);

  const stats = useMemo(() => {
    const total = EMPLOYEES_SEED.length;
    const newHires = EMPLOYEES_SEED.filter((e) => new Date(e.joinedAt) > new Date('2024-12-31')).length;
    const exited = EMPLOYEES_SEED.filter((e) => e.status === 'Exited').length;
    const openRoles = 8; // placeholder
    return { total, newHires, exited, openRoles };
  }, []);

  function statusIntent(status: EmployeeStatus) {
    if (status === 'Active') return 'success' as const;
    if (status === 'On Leave') return 'warning' as const;
    return 'danger' as const;
  }

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: theme.colors.primary, color: theme.colors.tertiary }}
    >
      <main className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6 md:py-8">
        {/* Top Bar */}
        <div className="mb-6 flex flex-col gap-4 md:mb-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold" style={{ color: 'white' }}>
              HR Dashboard
            </h1>
            <p className="mt-1 text-sm" style={{ color: 'rgba(226,232,240,0.8)' }}>
              Manage headcount, hiring, and engagement at a glance.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              onClick={() => exportCSV(filtered)}
              aria-label="Export employees CSV"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke={theme.colors.accent} {...icon()}>
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M7 10l5 5 5-5M12 15V3" />
              </svg>
              Export CSV
            </Button>
            <Button onClick={() => alert('Open Add Employee modal')} aria-label="Add employee">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...icon('text-white')}>
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 6v12M6 12h12" />
              </svg>
              Add Employee
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KPI
            title="Total Employees"
            value={stats.total}
            sub="Across all departments"
            gradFrom={theme.colors.accent}
            gradTo={theme.colors.secondary}
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke={theme.colors.tertiary} {...icon()}>
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M6 21a6 6 0 0 1 12 0" />
              </svg>
            }
          />
          <KPI
            title="New Hires (YTD)"
            value={stats.newHires}
            sub="Joined in 2025"
            gradFrom="#22c55e"
            gradTo={theme.colors.accent}
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke={theme.colors.tertiary} {...icon()}>
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            }
          />
          <KPI
            title="Attrition"
            value={stats.exited}
            sub="Exited employees"
            gradFrom="#ef4444"
            gradTo={theme.colors.secondary}
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke={theme.colors.tertiary} {...icon()}>
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M19 7l-7 7-7-7" />
              </svg>
            }
          />
          <KPI
            title="Open Roles"
            value={stats.openRoles}
            sub="Currently hiring"
            gradFrom={theme.colors.secondary}
            gradTo="#8b5cf6"
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke={theme.colors.tertiary} {...icon()}>
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M6 7v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7" />
              </svg>
            }
          />
        </div>

        {/* Charts Row */}
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <Surface className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Headcount Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartPlaceholder title="Headcount Over Time" />
            </CardContent>
          </Surface>

          <Surface>
            <CardHeader>
              <CardTitle>Department Split</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartPlaceholder title="Department Distribution" />
            </CardContent>
          </Surface>
        </div>

        {/* Employees */}
        <Surface className="mt-6">
          <CardHeader>
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <CardTitle>Employees</CardTitle>
              <div className="text-xs" style={{ color: 'rgba(226,232,240,0.75)' }}>
                Showing {filtered.length} of {EMPLOYEES_SEED.length}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Filters */}
            <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center">
              <div className="relative w-full">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="pointer-events-none absolute left-3 top-2.5 h-4 w-4"
                  style={{ color: 'rgba(226,232,240,0.6)' }}
                >
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M10 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search name, email, role, id, location..."
                  className="w-full rounded-lg border px-9 py-2 text-sm placeholder-gray-400 outline-none"
                  style={{
                    backgroundColor: theme.colors.primary,
                    borderColor: 'rgba(255,255,255,0.08)',
                    color: theme.colors.tertiary,
                  }}
                  value={filters.query}
                  onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
                />
              </div>

              <Select
                label="Department"
                value={filters.department}
                onChange={(v) => setFilters((f) => ({ ...f, department: v as FilterState['department'] }))}
                items={DEPARTMENTS}
              />
              <Select
                label="Status"
                value={filters.status}
                onChange={(v) => setFilters((f) => ({ ...f, status: v as FilterState['status'] }))}
                items={STATUSES}
              />
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse text-sm">
                <thead>
                  <tr
                    className="text-left text-xs uppercase"
                    style={{ color: 'rgba(226,232,240,0.6)' }}
                  >
                    <th className="px-3 py-2">Employee</th>
                    <th className="px-3 py-2">Department</th>
                    <th className="px-3 py-2">Role</th>
                    <th className="px-3 py-2">Location</th>
                    <th className="px-3 py-2">Joined</th>
                    <th className="px-3 py-2">Status</th>
                    <th className="px-3 py-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((e) => (
                    <tr
                      key={e.id}
                      className="border-t"
                      style={{
                        borderColor: 'rgba(255,255,255,0.06)',
                        backgroundColor: 'transparent',
                      }}
                    >
                      <td className="px-3 py-3">
                        <div className="flex flex-col">
                          <span className="font-medium" style={{ color: 'white' }}>
                            {e.name}
                          </span>
                          <span style={{ color: 'rgba(226,232,240,0.75)' }}>{e.email}</span>
                          <span className="text-[11px]" style={{ color: 'rgba(226,232,240,0.55)' }}>
                            {e.id}
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-3" style={{ color: theme.colors.tertiary }}>
                        {e.department}
                      </td>
                      <td className="px-3 py-3" style={{ color: theme.colors.tertiary }}>
                        {e.role}
                      </td>
                      <td className="px-3 py-3" style={{ color: theme.colors.tertiary }}>
                        {e.location}
                      </td>
                      <td className="px-3 py-3" style={{ color: theme.colors.tertiary }}>
                        {new Date(e.joinedAt).toLocaleDateString()}
                      </td>
                      <td className="px-3 py-3">
                        <Badge intent={statusIntent(e.status)}>{e.status}</Badge>
                      </td>
                      <td className="px-3 py-3">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            className="px-2 py-1 text-xs"
                            onClick={() => alert(`Viewing ${e.name}`)}
                          >
                            View
                          </Button>
                          <Button
                            variant="secondary"
                            className="px-2 py-1 text-xs"
                            onClick={() => alert(`Editing ${e.name}`)}
                          >
                            Edit
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-3 py-8 text-center"
                        style={{ color: 'rgba(226,232,240,0.7)' }}
                      >
                        No employees match the current filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Surface>

        {/* Footer note */}
        <div className="mt-6 text-center text-xs" style={{ color: 'rgba(226,232,240,0.55)' }}>
          Built with your theme for a cohesive, accessible, and modern HR experience.
        </div>
      </main>
    </div>
  );
}

// ---------- Select (theme-aware) ----------
function Select<T extends string>({
  label,
  value,
  onChange,
  items,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  items: T[];
}) {
  return (
    <div className="flex items-center gap-2">
      <label className="text-xs" style={{ color: 'rgba(226,232,240,0.75)' }}>
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="rounded-lg border px-3 py-2 text-sm"
        style={{
          backgroundColor: theme.colors.primary,
          borderColor: 'rgba(255,255,255,0.08)',
          color: theme.colors.tertiary,
        }}
      >
        {items.map((it) => (
          <option key={it} value={it} style={{ color: '#0f172a' }}>
            {it}
          </option>
        ))}
      </select>
    </div>
  );
}
