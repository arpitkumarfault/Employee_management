'use client'
import { useEffect, useState } from 'react'
import { 
  Users, 
  UserPlus, 
  Clock, 
  TrendingUp, 
  Menu, 
  X, 
  Search,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  Activity,
  UserCheck,
  UserX
} from 'lucide-react'
import { useTheme } from '../../../../../Context/ThemeContext'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'

const dummyData = {
  totalUsers: 120,
  pendingApprovals: 5,
  activeUsers: 100,
  inactiveUsers: 20,
  recentRegistrations: [
    { name: 'Arjun Mehta', role: 'Manager', status: 'Pending', email: 'arjun@company.com', joinDate: '2024-01-15' },
    { name: 'Sonia Kapoor', role: 'HR', status: 'Approved', email: 'sonia@company.com', joinDate: '2024-01-14' },
    { name: 'Nikhil Rao', role: 'Employee', status: 'Approved', email: 'nikhil@company.com', joinDate: '2024-01-13' },
    { name: 'Priya Singh', role: 'Manager', status: 'Rejected', email: 'priya@company.com', joinDate: '2024-01-12' },
  ],
}

export default function SuperAdminDashboard() {
  const [data] = useState(dummyData)
  const { colors } = useTheme()
  const router = useRouter()
  const [pendingRequests, setPendingRequests] = useState(0)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [searchTerm, setSearchTerm] = useState('')
  
  const onLogout = async () => {
    try {
      await axios.get("api/users/super-admin-logout", {}).then(() => {
        toast.success("Successfully logged out")
        router.push("/")
      })
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error("An unexpected error occurred")
      }
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('/api/users/get-approval-request')
          setPendingRequests(response.data.requests.length)
          console.log(">>>>>>",response);
          
        toast.success('Successfully fetched approval requests ✅')
      } catch (error) {
        console.error('Error fetching data:', error);
        toast.error('Failed to fetch data')
      }
    };

    fetchData();
  }, []);

  const handleStatCardClick = (type) => {
    switch(type) {
      case 'totalUsers':
        router.push('/super-admin/users')
        break
      case 'pendingApprovals':
        router.push('/super-admin/approvals')
        break
      case 'activeUsers':
        router.push('/super-admin/users?status=active')
        break
      case 'inactiveUsers':
        router.push('/super-admin/users?status=inactive')
        break
    }
  }

  const filteredRegistrations = data.recentRegistrations.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity, path: '/super-admin' },
    { id: 'users', label: 'Users', icon: Users, path: '/super-admin/users' },
    { id: 'approvals', label: 'Approvals', icon: UserPlus, path: '/super-admin/approvals' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/super-admin/settings' },
  ]

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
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
                Super Admin
              </h2>
              <p className="text-sm text-slate-400 mt-1">Control Center</p>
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
                router.push(item.path)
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
          <button
            onClick={onLogout}
            className="w-full flex items-center px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 hover:bg-red-500/20 transition-all duration-200"
          >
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
      <main className="flex-1 min-h-screen">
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
                <h1 className="text-2xl md:text-3xl font-bold text-white">Dashboard</h1>
                <p className="text-slate-400 text-sm md:text-base">Welcome back, Super Admin</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-300 hover:text-white relative">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {pendingRequests}
                </span>
              </button>
              <a href='/adminprofile' className="h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <Users size={16} className="text-white" />
              </a>
            </div>
          </div>
        </header>

        <div className="p-4 md:p-6 space-y-6">
          {/* Stats Grid */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <StatCard 
              icon={<Users size={24} />} 
              label="Total Users" 
              value={data.totalUsers}
              trend="+12%"
              color="blue"
              onClick={() => handleStatCardClick('totalUsers')}
            />
            <StatCard 
              icon={<UserPlus size={24} />} 
              label="Pending Approvals" 
              value={pendingRequests}
              trend="+3"
              color="yellow"
              onClick={() => handleStatCardClick('pendingApprovals')}
            />
            <StatCard 
              icon={<UserCheck size={24} />} 
              label="Active Users" 
              value={data.activeUsers}
              trend="+8%"
              color="green"
              onClick={() => handleStatCardClick('activeUsers')}
            />
            <StatCard 
              icon={<UserX size={24} />} 
              label="Inactive Users" 
              value={data.inactiveUsers}
              trend="-2%"
              color="red"
              onClick={() => handleStatCardClick('inactiveUsers')}
            />
          </section>

          {/* Recent Registrations */}
          <section className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 overflow-hidden">
            <div className="p-6 border-b border-slate-700/50">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                <div>
                  <h2 className="text-xl font-bold text-white mb-1">Recent Registrations</h2>
                  <p className="text-slate-400 text-sm">Latest user registration requests</p>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-700/30">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold text-slate-300">User</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-300">Role</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-300">Join Date</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-300">Status</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-300">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRegistrations.map((user, idx) => (
                    <tr key={idx} className="hover:bg-slate-700/30 transition-colors border-b border-slate-700/30">
                      <td className="py-4 px-6">
                        <div>
                          <div className="font-medium text-white">{user.name}</div>
                          <div className="text-slate-400 text-xs">{user.email}</div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-slate-300">{user.role}</td>
                      <td className="py-4 px-6 text-slate-300">{user.joinDate}</td>
                      <td className="py-4 px-6">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            user.status === 'Approved'
                              ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                              : user.status === 'Pending'
                              ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                              : 'bg-red-500/20 text-red-300 border border-red-500/30'
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <button className="text-blue-400 hover:text-blue-300 transition-colors">
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

const StatCard = ({ icon, label, value, trend, color, onClick }) => {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600 border-blue-500/30',
    yellow: 'from-yellow-500 to-yellow-600 border-yellow-500/30',
    green: 'from-green-500 to-green-600 border-green-500/30',
    red: 'from-red-500 to-red-600 border-red-500/30',
  }

  const trendColor = trend?.startsWith('+') ? 'text-green-400' : 'text-red-400'

  return (
    <div 
      onClick={onClick}
      className="group bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl 
                 hover:bg-slate-700/50 transition-all duration-300 cursor-pointer
                 hover:scale-105 hover:shadow-xl hover:shadow-slate-900/20"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className={`p-3 rounded-xl bg-gradient-to-r ${colorClasses[color]} border`}>
            <div className="text-white">{icon}</div>
          </div>
          <div>
            <p className="text-slate-400 text-sm font-medium">{label}</p>
            <div className="flex items-center space-x-2">
              <h3 className="text-2xl font-bold text-white">{value}</h3>
              {trend && (
                <span className={`text-xs font-medium ${trendColor} flex items-center`}>
                  <TrendingUp size={12} className="mr-1" />
                  {trend}
                </span>
              )}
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
