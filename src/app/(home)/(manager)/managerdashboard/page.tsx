'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  Users,
  BarChart3,
  Calendar,
  Clock,
  TrendingUp,
  TrendingDown,
  UserPlus,
  UserCheck,
  UserX,
  Award,
  Target,
  Activity,
  Bell,
  Search,
  Filter,
  MoreHorizontal,
  ChevronRight,
  Download,
  Plus,
  Settings,
  LogOut,
  Menu,
  X,
  Star,
  CheckCircle,
  AlertTriangle,
  Eye,
  Edit,
  Trash2,
  MessageSquare,
  Send
} from 'lucide-react'

interface Employee {
  id: string
  name: string
  role: string
  department: string
  email: string
  status: 'Active' | 'Inactive' | 'On Leave'
  performance: number
  joinDate: string
  avatar: string
  tasks: number
  completedTasks: number
}

interface Task {
  id: string
  title: string
  assignee: string
  priority: 'High' | 'Medium' | 'Low'
  status: 'Pending' | 'In Progress' | 'Completed' | 'Overdue'
  dueDate: string
  progress: number
}

interface Announcement {
  id: string
  title: string
  message: string
  type: 'info' | 'warning' | 'success'
  date: string
  author: string
}

const ManagerDashboard: React.FC = () => {
  const router = useRouter()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [showNewTaskModal, setShowNewTaskModal] = useState(false)
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false)

  // Mock data
  const [employees] = useState<Employee[]>([
    {
      id: '1',
      name: 'Rahul Sharma',
      role: 'Senior Developer',
      department: 'Engineering',
      email: 'rahul@company.com',
      status: 'Active',
      performance: 92,
      joinDate: '2023-01-15',
      avatar: 'RS',
      tasks: 15,
      completedTasks: 12
    },
    {
      id: '2',
      name: 'Priya Patel',
      role: 'UI/UX Designer',
      department: 'Design',
      email: 'priya@company.com',
      status: 'Active',
      performance: 88,
      joinDate: '2023-02-20',
      avatar: 'PP',
      tasks: 10,
      completedTasks: 9
    },
    {
      id: '3',
      name: 'Amit Kumar',
      role: 'Backend Developer',
      department: 'Engineering',
      email: 'amit@company.com',
      status: 'On Leave',
      performance: 85,
      joinDate: '2023-03-10',
      avatar: 'AK',
      tasks: 8,
      completedTasks: 6
    }
  ])

  const [tasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Implement authentication system',
      assignee: 'Rahul Sharma',
      priority: 'High',
      status: 'In Progress',
      dueDate: '2024-02-15',
      progress: 75
    },
    {
      id: '2',
      title: 'Design user dashboard',
      assignee: 'Priya Patel',
      priority: 'Medium',
      status: 'Completed',
      dueDate: '2024-02-10',
      progress: 100
    },
    {
      id: '3',
      title: 'API integration',
      assignee: 'Amit Kumar',
      priority: 'High',
      status: 'Pending',
      dueDate: '2024-02-20',
      progress: 0
    }
  ])

  const [announcements] = useState<Announcement[]>([
    {
      id: '1',
      title: 'Team Meeting Tomorrow',
      message: 'Quarterly review meeting scheduled for 10 AM in conference room.',
      type: 'info',
      date: '2024-02-08',
      author: 'Manager'
    },
    {
      id: '2',
      title: 'Project Deadline Update',
      message: 'The client project deadline has been extended by one week.',
      type: 'warning',
      date: '2024-02-07',
      author: 'Manager'
    }
  ])

  const stats = [
    {
      title: 'Total Employees',
      value: employees.length,
      change: '+12%',
      changeType: 'increase',
      icon: <Users size={24} />,
      color: 'blue'
    },
    {
      title: 'Active Projects',
      value: 8,
      change: '+5%',
      changeType: 'increase',
      icon: <Target size={24} />,
      color: 'green'
    },
    {
      title: 'Pending Tasks',
      value: tasks.filter(t => t.status === 'Pending').length,
      change: '-3%',
      changeType: 'decrease',
      icon: <Clock size={24} />,
      color: 'orange'
    },
    {
      title: 'Team Performance',
      value: '89%',
      change: '+7%',
      changeType: 'increase',
      icon: <Award size={24} />,
      color: 'purple'
    }
  ]

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-green-400 bg-green-500/20 border-green-500/30'
      case 'Inactive': return 'text-red-400 bg-red-500/20 border-red-500/30'
      case 'On Leave': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30'
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'text-red-400 bg-red-500/20 border-red-500/30'
      case 'Medium': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30'
      case 'Low': return 'text-green-400 bg-green-500/20 border-green-500/30'
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30'
    }
  }

  const getTaskStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'text-green-400 bg-green-500/20 border-green-500/30'
      case 'In Progress': return 'text-blue-400 bg-blue-500/20 border-blue-500/30'
      case 'Pending': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30'
      case 'Overdue': return 'text-red-400 bg-red-500/20 border-red-500/30'
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30'
    }
  }

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'employees', label: 'Employees', icon: Users },
    { id: 'tasks', label: 'Tasks', icon: CheckCircle },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'reports', label: 'Reports', icon: Activity },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  return (
    <div className="max-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex">
      {/* Sidebar */}
      <aside className={`
        fixed md:relative z-50 h-full md:h-auto
        w-72 md:w-64 bg-gradient-to-b from-slate-800 to-slate-900
        text-white transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        border-r border-slate-700/50 backdrop-blur-xl
      `}>
        <div className="p-6 border-b border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Manager Portal
              </h2>
              <p className="text-sm text-slate-400 mt-1">Team Management</p>
            </div>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="md:hidden p-2 hover:bg-slate-700 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id)
                setIsSidebarOpen(false)
              }}
              className={`
                w-full flex items-center px-4 py-3 rounded-xl transition-all duration-200
                ${activeTab === item.id 
                  ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 text-blue-300' 
                  : 'hover:bg-slate-700/50 text-slate-300 hover:text-white'
                }
              `}
            >
              <item.icon size={18} />
              <span className="ml-3 font-medium">{item.label}</span>
              <ChevronRight size={16} className="ml-auto opacity-50" />
            </button>
          ))}
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <button className="w-full flex items-center px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 hover:bg-red-500/20 transition-all duration-200">
            <LogOut size={18} />
            <span className="ml-3 font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 max-h-screen min-h-screen overflow-y-scroll">
        {/* Header */}
        <header className="bg-slate-800/50 backdrop-blur-xl border-b border-slate-700/50 p-4 md:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="md:hidden p-2 hover:bg-slate-700 rounded-lg transition-colors text-white"
              >
                <Menu size={20} />
              </button>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white capitalize">
                  {activeTab === 'dashboard' ? 'Manager Dashboard' : activeTab}
                </h1>
                <p className="text-slate-400 text-sm md:text-base">
                  {activeTab === 'dashboard' ? 'Welcome back, John Manager' : `Manage your team's ${activeTab}`}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-300 hover:text-white relative">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  3
                </span>
              </button>
              <div className="h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <Users size={16} className="text-white" />
              </div>
            </div>
          </div>
        </header>

        <div className="p-4 md:p-6 space-y-6">
          {/* Dashboard View */}
          {activeTab === 'dashboard' && (
            <>
              {/* Stats Grid */}
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {stats.map((stat, index) => (
                  <StatCard key={index} {...stat} />
                ))}
              </section>

              {/* Charts and Quick Actions */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Team Performance Chart */}
                <div className="lg:col-span-2 bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-white">Team Performance</h3>
                    <button className="text-slate-400 hover:text-white transition-colors">
                      <MoreHorizontal size={20} />
                    </button>
                  </div>
                  <div className="h-64 flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 size={64} className="text-slate-600 mx-auto mb-4" />
                      <p className="text-slate-400">Performance chart visualization</p>
                      <p className="text-sm text-slate-500">Chart component would go here</p>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-6">
                  <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
                  <div className="space-y-4">
                    <button
                      onClick={() => setShowNewTaskModal(true)}
                      className="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-xl hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-200"
                    >
                      <Plus size={18} className="text-blue-300" />
                      <span className="text-white font-medium">Assign New Task</span>
                    </button>
                    <button
                      onClick={() => setShowAnnouncementModal(true)}
                      className="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl hover:from-green-500/30 hover:to-emerald-500/30 transition-all duration-200"
                    >
                      <MessageSquare size={18} className="text-green-300" />
                      <span className="text-white font-medium">Make Announcement</span>
                    </button>
                    <button className="w-full flex items-center space-x-3 p-3 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 rounded-xl hover:from-orange-500/30 hover:to-red-500/30 transition-all duration-200">
                      <Download size={18} className="text-orange-300" />
                      <span className="text-white font-medium">Generate Report</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Recent Activities and Announcements */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Tasks */}
                <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-white">Recent Tasks</h3>
                    <button 
                      onClick={() => setActiveTab('tasks')}
                      className="text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium"
                    >
                      View All
                    </button>
                  </div>
                  <div className="space-y-4">
                    {tasks.slice(0, 3).map((task) => (
                      <div key={task.id} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl">
                        <div className="flex-1">
                          <h4 className="font-medium text-white text-sm">{task.title}</h4>
                          <p className="text-xs text-slate-400 mt-1">{task.assignee}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                            {task.priority}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Announcements */}
                <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-white">Announcements</h3>
                    <button 
                      onClick={() => setShowAnnouncementModal(true)}
                      className="text-green-400 hover:text-green-300 transition-colors text-sm font-medium"
                    >
                      New
                    </button>
                  </div>
                  <div className="space-y-4">
                    {announcements.map((announcement) => (
                      <div key={announcement.id} className="p-3 bg-slate-700/30 rounded-xl">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-white text-sm">{announcement.title}</h4>
                          <span className="text-xs text-slate-500">{announcement.date}</span>
                        </div>
                        <p className="text-xs text-slate-400">{announcement.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Employees View */}
          {activeTab === 'employees' && (
            <div className="space-y-6">
              {/* Search and Filter */}
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    placeholder="Search employees..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <button className="flex items-center space-x-2 px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white hover:bg-slate-700 transition-colors">
                    <Filter size={18} />
                    <span>Filter</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg text-white hover:shadow-lg transition-all duration-200">
                    <UserPlus size={18} />
                    <span>Add Employee</span>
                  </button>
                </div>
              </div>

              {/* Employees Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEmployees.map((employee) => (
                  <div key={employee.id} className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-6 hover:bg-slate-700/50 transition-all duration-200">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                        {employee.avatar}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-white">{employee.name}</h3>
                        <p className="text-sm text-slate-400">{employee.role}</p>
                      </div>
                      <button
                        onClick={() => setSelectedEmployee(employee)}
                        className="p-2 hover:bg-slate-600 rounded-lg transition-colors"
                      >
                        <Eye size={16} className="text-slate-400" />
                      </button>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-400">Status</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(employee.status)}`}>
                          {employee.status}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-400">Performance</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-16 bg-slate-700 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"
                              style={{ width: `${employee.performance}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-white font-medium">{employee.performance}%</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-400">Tasks</span>
                        <span className="text-sm text-white">
                          {employee.completedTasks}/{employee.tasks}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tasks View */}
          {activeTab === 'tasks' && (
            <div className="space-y-6">
              <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 overflow-hidden">
                <div className="p-6 border-b border-slate-700/50">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white">Task Management</h3>
                    <button 
                      onClick={() => setShowNewTaskModal(true)}
                      className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg text-white hover:shadow-lg transition-all duration-200"
                    >
                      <Plus size={18} />
                      <span>New Task</span>
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-700/30">
                      <tr>
                        <th className="text-left py-4 px-6 font-semibold text-slate-300">Task</th>
                        <th className="text-left py-4 px-6 font-semibold text-slate-300">Assignee</th>
                        <th className="text-left py-4 px-6 font-semibold text-slate-300">Priority</th>
                        <th className="text-left py-4 px-6 font-semibold text-slate-300">Status</th>
                        <th className="text-left py-4 px-6 font-semibold text-slate-300">Progress</th>
                        <th className="text-left py-4 px-6 font-semibold text-slate-300">Due Date</th>
                        <th className="text-left py-4 px-6 font-semibold text-slate-300">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tasks.map((task) => (
                        <tr key={task.id} className="hover:bg-slate-700/30 transition-colors border-b border-slate-700/30">
                          <td className="py-4 px-6">
                            <div className="font-medium text-white">{task.title}</div>
                          </td>
                          <td className="py-4 px-6 text-slate-300">{task.assignee}</td>
                          <td className="py-4 px-6">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                              {task.priority}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getTaskStatusColor(task.status)}`}>
                              {task.status}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center space-x-2">
                              <div className="w-16 bg-slate-700 rounded-full h-2">
                                <div 
                                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                                  style={{ width: `${task.progress}%` }}
                                ></div>
                              </div>
                              <span className="text-sm text-white">{task.progress}%</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-slate-300">{task.dueDate}</td>
                          <td className="py-4 px-6">
                            <div className="flex items-center space-x-2">
                              <button className="p-1 hover:bg-slate-600 rounded transition-colors">
                                <Edit size={14} className="text-slate-400 hover:text-white" />
                              </button>
                              <button className="p-1 hover:bg-slate-600 rounded transition-colors">
                                <Trash2 size={14} className="text-red-400 hover:text-red-300" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Modals would go here */}
      {showNewTaskModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-xl font-bold text-white mb-4">Assign New Task</h3>
            {/* Task form would go here */}
            <div className="flex justify-end space-x-3 mt-6">
              <button 
                onClick={() => setShowNewTaskModal(false)}
                className="px-4 py-2 border border-slate-600 rounded-lg text-slate-300 hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg text-white hover:shadow-lg transition-all duration-200">
                Assign Task
              </button>
            </div>
          </div>
        </div>
      )}

      {showAnnouncementModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-xl font-bold text-white mb-4">Make Announcement</h3>
            {/* Announcement form would go here */}
            <div className="flex justify-end space-x-3 mt-6">
              <button 
                onClick={() => setShowAnnouncementModal(false)}
                className="px-4 py-2 border border-slate-600 rounded-lg text-slate-300 hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg text-white hover:shadow-lg transition-all duration-200">
                <Send size={16} className="inline mr-2" />
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// StatCard Component
interface StatCardProps {
  title: string
  value: string | number
  change: string
  changeType: 'increase' | 'decrease'
  icon: React.ReactNode
  color: string
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, changeType, icon, color }) => {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600 border-blue-500/30',
    green: 'from-green-500 to-green-600 border-green-500/30',
    orange: 'from-orange-500 to-orange-600 border-orange-500/30',
    purple: 'from-purple-500 to-purple-600 border-purple-500/30',
  }

  return (
    <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl hover:bg-slate-700/50 transition-all duration-300 cursor-pointer hover:scale-105">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className={`p-3 rounded-xl bg-gradient-to-r ${colorClasses[color]} border`}>
            <div className="text-white">{icon}</div>
          </div>
          <div>
            <p className="text-slate-400 text-sm font-medium">{title}</p>
            <div className="flex items-center space-x-2">
              <h3 className="text-2xl font-bold text-white">{value}</h3>
              <span className={`text-xs font-medium flex items-center ${
                changeType === 'increase' ? 'text-green-400' : 'text-red-400'
              }`}>
                {changeType === 'increase' ? <TrendingUp size={12} className="mr-1" /> : <TrendingDown size={12} className="mr-1" />}
                {change}
              </span>
            </div>
          </div>
        </div>
        <ChevronRight 
          size={20} 
          className="text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" 
        />
      </div>
    </div>
  )
}

export default ManagerDashboard
