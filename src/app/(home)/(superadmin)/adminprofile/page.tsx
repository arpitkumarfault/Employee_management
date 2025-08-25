'use client';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import ChartPlaceholder from "@/components/ui/chartPlaceholder";
import { theme } from "@/Thems";
import { useEffect, useState } from "react";
import axios from "axios";

export default function SuperAdminProfilePage() {

  const [username,setUsername] = useState("")
  const [email,setEmail] = useState("")
  const [userData,setUserData] = useState("")


  useEffect(()=>{
    getUserData()
  },[])

  const getUserData = async() =>{
  const response = await axios.get('/api/users/get-admin-data',{
    headers:{
      "Content-Type":"application/json",
    },
    withCredentials:true
  })
  
  console.log("the user data>>",response);
}
  return (
    <div
      className="min-h-screen p-8 relative overflow-hidden"
      style={{ 
        background: `linear-gradient(135deg, ${theme.colors.primary} 0%, #1E293B 50%, ${theme.colors.primary} 100%)`,
        color: theme.colors.tertiary 
      }}
    >
      {/* Decorative background elements */}
      <div 
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5 blur-3xl"
        style={{ backgroundColor: theme.colors.accent }}
      />
      <div 
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-5 blur-3xl"
        style={{ backgroundColor: theme.colors.secondary }}
      />

      {/* Header with gradient */}
      <div className="mb-12 relative">
        <div 
          className="absolute inset-0 rounded-xl opacity-10 blur-sm"
          style={{ backgroundColor: theme.colors.accent }}
        />
        <div className="relative bg-opacity-20 backdrop-blur-sm rounded-xl p-6 flex items-center justify-between border border-opacity-20"
          style={{ 
            backgroundColor: theme.colors.fourth,
            borderColor: theme.colors.accent 
          }}
        >
          <div>
            <h1 className="text-3xl font-bold mb-2" style={{ color: theme.colors.tertiary }}>
              Super Admin Dashboard
            </h1>
            <p className="text-lg opacity-75">Welcome back, Alex Morgan</p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              className="px-6 py-3 text-white font-semibold shadow-lg transform hover:scale-105 transition-all duration-200"
              style={{ 
                background: `linear-gradient(45deg, ${theme.colors.secondary}, ${theme.colors.accent})`,
                boxShadow: `0 8px 25px ${theme.colors.secondary}40`
              }}
            >
              Edit Profile
            </Button>
            <Button
              variant="ghost"
              className="px-4 py-3 rounded-lg border border-opacity-30 backdrop-blur-sm hover:scale-105 transition-all duration-200"
              style={{ 
                borderColor: theme.colors.accent,
                backgroundColor: `${theme.colors.fourth}20`
              }}
            >
              Settings
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        {/* Enhanced Profile Card */}
        <div className="lg:col-span-1 relative">
          <Card
            className="relative overflow-hidden shadow-2xl border-0 transform hover:scale-105 transition-all duration-300"
            style={{
              background: `linear-gradient(135deg, ${theme.colors.fourth} 0%, #2D3748 100%)`,
              color: theme.colors.tertiary,
              boxShadow: `0 20px 40px ${theme.colors.primary}80`
            }}
          >
            {/* Card glow effect */}
            <div 
              className="absolute inset-0 opacity-20 blur-xl"
              style={{ backgroundColor: theme.colors.accent }}
            />
            
            <CardHeader className="relative">
              <CardTitle className="text-xl font-bold">Profile Overview</CardTitle>
            </CardHeader>
            
            <CardContent className="relative flex flex-col items-center text-center gap-4">
              {/* Enhanced Avatar with ring */}
              <div className="relative">
                <div 
                  className="absolute inset-0 rounded-full animate-pulse"
                  style={{ backgroundColor: theme.colors.accent, opacity: 0.3 }}
                />
                <div
                  className="relative h-28 w-28 rounded-full flex items-center justify-center text-2xl font-bold shadow-xl border-4"
                  style={{ 
                    background: `linear-gradient(135deg, ${theme.colors.accent}, ${theme.colors.secondary})`,
                    color: "white",
                    borderColor: theme.colors.tertiary
                  }}
                >
                  AM
                </div>
              </div>

              {/* Enhanced name section */}
              <div className="space-y-2">
                <h2 className="text-xl font-bold">Alex Morgan</h2>
                <p 
                  className="text-sm font-medium px-3 py-1 rounded-full"
                  style={{ backgroundColor: `${theme.colors.secondary}20`, color: theme.colors.tertiary }}
                >
                  Super Administrator
                </p>
                <Badge variant="success">● Online</Badge>
              </div>

              {/* Enhanced info cards */}
              <div className="mt-6 w-full space-y-3 text-sm">
                {[
                  { label: "Email", value: "admin@system.io" },
                  { label: "Phone", value: "+91-9812345678" },
                  { label: "Joined", value: "Jan 10, 2023" },
                  { label: "Last Login", value: "2 mins ago" }
                ].map((item, idx) => (
                  <div 
                    key={idx}
                    className="flex justify-between p-3 rounded-lg border border-opacity-20"
                    style={{ 
                      backgroundColor: `${theme.colors.primary}30`,
                      borderColor: theme.colors.accent
                    }}
                  >
                    <span className="font-medium opacity-75">{item.label}:</span>
                    <span>{item.value}</span>
                  </div>
                ))}
              </div>

              {/* Enhanced action buttons */}
              <div className="flex gap-3 mt-6 w-full">
                <Button
                  variant="primary"
                  className="flex-1 py-3 font-semibold shadow-lg hover:scale-105 transition-all duration-200"
                  style={{ 
                    background: `linear-gradient(45deg, ${theme.colors.secondary}, #8B5CF6)`,
                    boxShadow: `0 6px 20px ${theme.colors.secondary}40`
                  }}
                >
                  Message
                </Button>
                <Button
                  variant="ghost"
                  className="px-4 py-3 rounded-lg border border-opacity-30 hover:scale-105 transition-all duration-200"
                  style={{ 
                    borderColor: theme.colors.accent,
                    backgroundColor: `${theme.colors.fourth}40`
                  }}
                >
                  🚪
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Right Panel */}
        <div className="lg:col-span-3 space-y-8">
          {/* Stats Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Total Users", value: "12,543", change: "+12%", icon: "👥" },
              { title: "Active Sessions", value: "1,205", change: "+5%", icon: "🔥" },
              { title: "System Health", value: "98.5%", change: "+0.3%", icon: "💚" }
            ].map((stat, idx) => (
              <Card
                key={idx}
                className="relative overflow-hidden shadow-xl border-0 transform hover:scale-105 transition-all duration-300"
                style={{
                  background: `linear-gradient(135deg, ${theme.colors.fourth} 0%, #2D3748 100%)`,
                  boxShadow: `0 10px 25px ${theme.colors.primary}60`
                }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-75">{stat.title}</p>
                      <p className="text-2xl font-bold mt-1">{stat.value}</p>
                      <p 
                        className="text-sm mt-1 font-medium"
                        style={{ color: theme.colors.accent }}
                      >
                        {stat.change} from last month
                      </p>
                    </div>
                    <div 
                      className="text-3xl p-3 rounded-full"
                      style={{ backgroundColor: `${theme.colors.accent}20` }}
                    >
                      {stat.icon}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Enhanced Analytics Card */}
          <Card
            className="shadow-2xl border-0 overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${theme.colors.fourth} 0%, #2D3748 100%)`,
              boxShadow: `0 20px 40px ${theme.colors.primary}80`
            }}
          >
            <CardHeader 
              className="relative"
              style={{ borderColor: `${theme.colors.accent}30` }}
            >
              <div className="flex justify-between items-center">
                <CardTitle className="text-xl font-bold">System Analytics</CardTitle>
                <div className="flex gap-2">
                  <Badge variant="default">Live</Badge>
                  <Button variant="ghost" className="px-3 py-1 text-xs">Refresh</Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <ChartPlaceholder title="User Growth & System Metrics" />
            </CardContent>
          </Card>

          {/* Enhanced Bottom Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Quick Actions */}
            <Card
              className="shadow-xl border-0 transform hover:scale-105 transition-all duration-300"
              style={{
                background: `linear-gradient(135deg, ${theme.colors.fourth} 0%, #2D3748 100%)`,
                boxShadow: `0 15px 30px ${theme.colors.primary}60`
              }}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span>⚡</span> Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { title: "Manage Users", icon: "👥", desc: "Add, edit, or remove users" },
                  { title: "View Reports", icon: "📊", desc: "Analytics and insights" },
                  { title: "System Settings", icon: "⚙️", desc: "Configure system parameters" }
                ].map((action, idx) => (
                  <Button
                    key={idx}
                    variant="secondary"
                    className="w-full justify-start p-4 h-auto shadow-lg hover:scale-105 transition-all duration-200"
                    style={{ 
                      background: `linear-gradient(90deg, ${theme.colors.accent}20, ${theme.colors.secondary}20)`,
                      border: `1px solid ${theme.colors.accent}30`
                    }}
                  >
                    <div className="flex items-center gap-3 text-left">
                      <span className="text-xl">{action.icon}</span>
                      <div>
                        <div className="font-semibold">{action.title}</div>
                        <div className="text-xs opacity-75">{action.desc}</div>
                      </div>
                    </div>
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Permissions */}
            <Card
              className="shadow-xl border-0 transform hover:scale-105 transition-all duration-300"
              style={{
                background: `linear-gradient(135deg, ${theme.colors.fourth} 0%, #2D3748 100%)`,
                boxShadow: `0 15px 30px ${theme.colors.primary}60`
              }}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span>🛡️</span> Roles & Permissions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <Badge variant="default">Full Access</Badge>
                  <Badge variant="success">User Mgmt</Badge>
                  <Badge variant="warning">Audit Logs</Badge>
                  <Badge variant="danger">Critical Ops</Badge>
                  <Badge variant="default">Analytics</Badge>
                  <Badge variant="success">Reports</Badge>
                </div>
                
                <div className="mt-4 p-3 rounded-lg" style={{ backgroundColor: `${theme.colors.primary}40` }}>
                  <div className="flex justify-between text-sm">
                    <span>Permission Level</span>
                    <span className="font-bold" style={{ color: theme.colors.accent }}>100%</span>
                  </div>
                  <div 
                    className="w-full bg-gray-700 rounded-full h-2 mt-2 overflow-hidden"
                  >
                    <div 
                      className="h-2 rounded-full transition-all duration-1000"
                      style={{ 
                        width: '100%',
                        background: `linear-gradient(90deg, ${theme.colors.accent}, ${theme.colors.secondary})`
                      }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
