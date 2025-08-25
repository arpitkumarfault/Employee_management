"use client";

import { useState, useEffect } from "react";
import { Eye, EyeOff, Plus, UserPlus, Shield } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useTheme } from "../../../Context/ThemeContext";
import { ShieldCheck } from "lucide-react"; 
import login from "../../../src/images/login.png";
import Image from "next/image";

export default function LoginPage() {
  const { colors } = useTheme();
  const router = useRouter();
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [showExpandedOptions, setShowExpandedOptions] = useState(false);
  const [hasSuperAdmin, setHasSuperAdmin] = useState(false);

  const [formData, setFormData] = useState({
    id: "",
    password: "",
    role: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  // Check if super admin already exists
  useEffect(() => {
    const checkSuperAdminExists = async () => {
      try {
        // Replace this with your actual API call to check if super admin exists
        // const response = await fetch('/api/check-super-admin');
        // const data = await response.json();
        // setHasSuperAdmin(data.exists);
        
        // For demo purposes, set to false
        setHasSuperAdmin(false);
      } catch (error) {
        console.error("Error checking super admin:", error);
      }
    };

    checkSuperAdminExists();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!formData.role) {
        toast.error("Please select a role");
        return;
      }

      console.log("Login submitted with:", formData);
      toast.success("Successfully logged in");
      router.push("/super-admin-signin"); 
    } catch (error: unknown) {
      if (error instanceof Error) toast.error(error.message);
      else toast.error("Something went wrong!");
    }
  };

  const handleSignupNavigation = (route: string) => {
    router.push(route);
    setShowExpandedOptions(false);
  };

  const handleMouseEnterFloatingArea = () => {
    setShowExpandedOptions(true);
  };

  const handleMouseLeaveFloatingArea = () => {
    setShowExpandedOptions(false);
  };

  return (
    <div
      className="min-h-screen flex flex-col md:flex-row relative"
      style={{ backgroundColor: colors.primary }}
    >
      {/* Left Section */}
      <div
        className="hidden md:flex md:w-1/2 flex-col justify-center items-center p-10 space-y-6"
        style={{
          background: `linear-gradient(to bottom right, ${colors.secondary}, ${colors.accent})`,
          color: colors.primary,
        }}
      >
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold" style={{ color: colors.tertiary }}>
            Welcome to EMS
          </h1>
          <p className="text-md max-w-md" style={{ color: colors.tertiary }}>
            Empower your organization by managing employee records, access, and performance – all in one place.
          </p>
        </div>
        <div className="w-3/4 mt-6">
          <Image
            src={login}
            alt="Login Illustration"
            className="object-contain w-full h-auto rounded-lg"
            priority
          />
        </div>
      </div>

      {/* Right Login Section */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 sm:p-10">
        <div
          className="w-full max-w-md space-y-6"
          style={{
            backgroundColor: colors.fourth,
            border: `1px solid ${colors.secondary}`,
            borderRadius: "1rem",
            padding: "2rem",
            boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
          }}
        >
          <h2 className="text-3xl font-bold text-center" style={{ color: colors.tertiary }}>
            Login
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* ID Field */}
            <div>
              <label className="block text-sm mb-1" style={{ color: colors.tertiary }}>
                User ID
              </label>
              <input
                id="id"
                name="id"
                type="text"
                required
                value={formData.id}
                onChange={handleChange}
                placeholder="Enter your ID"
                className="w-full p-3 rounded-md outline-none text-sm transition-all duration-200 focus:ring-2"
                style={{
                  backgroundColor: colors.primary,
                  color: colors.tertiary,
                  border: `1px solid ${colors.secondary}`,
                }}
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm mb-1" style={{ color: colors.tertiary }}>
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full p-3 rounded-md outline-none text-sm transition-all duration-200 focus:ring-2"
                  style={{
                    backgroundColor: colors.primary,
                    color: colors.tertiary,
                    border: `1px solid ${colors.secondary}`,
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-md cursor-pointer font-medium transition-all duration-300 hover:shadow-lg transform hover:scale-[1.02]"
              style={{
                backgroundColor: colors.secondary,
                color: colors.primary,
              }}
            >
              Login
            </button>
          </form>

          <p className="text-sm text-center" style={{ color: colors.tertiary }}>
            Don't have an account?{" "}
            <span
              onClick={() => router.push("/signup")}
              className="underline cursor-pointer font-medium transition-colors hover:opacity-80"
              style={{ color: colors.secondary }}
            >
              Sign up
            </span>
          </p>

          {/* Super Admin Login Button */}
          <button
            onClick={() => router.push("/super-admin-signin")}
            className="w-full cursor-pointer flex items-center justify-center gap-2 py-2 mt-2 rounded-md font-medium text-sm transition-all duration-300 hover:shadow-md transform hover:scale-[1.02]"
            style={{
              backgroundColor: colors.accent,
              color: colors.primary,
            }}
          >
            <ShieldCheck size={18} />
            Super Admin Login
          </button>

          <p className="text-xs text-center" style={{ color: colors.tertiary }}>
            © {new Date().getFullYear()} Employee Management System
          </p>
        </div>
      </div>

      {/* Beautiful Expandable Signup Button - Only show if no super admin exists */}
      {!hasSuperAdmin && (
        <>
          {/* Blurred Background Overlay */}
          {showExpandedOptions && (
            <div 
              className="fixed inset-0 z-40 backdrop-blur-sm bg-black bg-opacity-10 transition-all duration-300"
              onClick={() => setShowExpandedOptions(false)}
            />
          )}

          {/* Floating Button Container */}
          <div 
            className="fixed bottom-6 right-6 z-50"
            onMouseEnter={handleMouseEnterFloatingArea}
            onMouseLeave={handleMouseLeaveFloatingArea}
          >
            <div className="relative">
              <div
                className={`absolute bottom-16 right-0 transition-all duration-300 ease-out ${
                  showExpandedOptions 
                    ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto' 
                    : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
                }`}
              >
                <div className="flex flex-col gap-3 mb-4">
                 

                  {/* Super Admin Signup */}
                  <button
                    onClick={() => router.push('/super-admin-signup')}
                    className="flex items-center gap-3 px-5 py-3 rounded-full shadow-xl transition-all duration-300 hover:shadow-2xl transform hover:scale-105 hover:translate-x-[-6px] min-w-[200px] backdrop-blur-sm"
                    style={{
                      backgroundColor: `${colors.accent}E6`, // Adding transparency
                      color: colors.primary,
                      border: `1px solid ${colors.accent}40`,
                    }}
                  >  
                    <Shield size={20} />
                    <span className="font-medium">Super Admin Signup</span>
                  </button>
                </div>
              </div>

              {/* Main Toggle Button */}
              <button
                onClick={() => setShowExpandedOptions(!showExpandedOptions)}
                className="relative w-16 h-16 rounded-full shadow-xl transition-all duration-300 hover:shadow-2xl transform hover:scale-110 flex items-center justify-center group"
                style={{
                  backgroundColor: colors.secondary,
                  color: colors.primary,
                }}
              >
                <div className="relative">
                  <Plus 
                    size={26} 
                    className={`transition-transform duration-300 ${
                      showExpandedOptions ? 'rotate-45' : 'rotate-0'
                    }`}
                  />
                </div>
                
                {/* Ripple Effect */}
                <div 
                  className={`absolute inset-0 rounded-full transition-opacity duration-1000 ${
                    showExpandedOptions ? 'animate-ping opacity-30' : 'opacity-20 animate-pulse'
                  }`}
                  style={{ backgroundColor: colors.accent }}
                />
                
                {/* Tooltip */}
                <div 
                  className={`absolute bottom-20 right-0 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-300 backdrop-blur-sm ${
                    showExpandedOptions ? 'opacity-0 scale-95' : 'opacity-0 group-hover:opacity-100 group-hover:scale-100'
                  }`}
                  style={{
                    backgroundColor: `${colors.tertiary}F0`,
                    color: colors.primary,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  }}
                >
                  Create New Account
                  {/* Tooltip Arrow */}
                  <div 
                    className="absolute top-full right-4 w-0 h-0"
                    style={{
                      borderLeft: '6px solid transparent',
                      borderRight: '6px solid transparent',
                      borderTop: `6px solid ${colors.tertiary}F0`,
                    }}
                  />
                </div>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
