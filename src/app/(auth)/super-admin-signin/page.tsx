"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "../../../../Context/ThemeContext";
import toast from "react-hot-toast";
import axios from "axios";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Shield,
  Crown,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Sparkles,
  LogIn,
  ArrowLeft
} from "lucide-react";

interface ColorTheme {
  primary: string;
  secondary: string;
  tertiary: string;
  accent: string;
  fourth: string;
}

interface FormErrors {
  email?: string;
  password?: string;
}

export default function SuperAdminLogin(): JSX.Element {
  const { colors }: { colors: ColorTheme } = useTheme();
  const router = useRouter();

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [rememberMe, setRememberMe] = useState<boolean>(false);

  const validateForm = (): boolean => {
    const errors: FormErrors = {};

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      errors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      errors.email = "Please enter a valid email address";
    }

    // Password validation
    if (!password) {
      errors.password = "Password is required";
    } else if (password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleLogin = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the errors in the form");
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.post(
        "/api/users/signin-super-admin",
        { email, password },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      toast.success("Login Successfully");
      router.push("/admindashboard");
    } catch (error: any) {
      const errorMessage =
        error?.response?.data?.message || error.message || "Login error";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: 'email' | 'password', value: string): void => {
    if (field === 'email') {
      setEmail(value);
      if (formErrors.email) {
        setFormErrors(prev => ({ ...prev, email: undefined }));
      }
    } else {
      setPassword(value);
      if (formErrors.password) {
        setFormErrors(prev => ({ ...prev, password: undefined }));
      }
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-full blur-2xl animate-float"></div>
      </div>

      {/* Back Button */}
      <button
        onClick={() => router.push('/')}
        className="absolute top-6 left-6 z-10 p-3 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all duration-300 group text-white"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
      </button>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Header Section */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-3xl mb-6 shadow-lg shadow-purple-500/25">
              <Crown size={32} className="text-white" />
            </div>
            
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500/10 to-blue-500/10 backdrop-blur-md rounded-full px-4 py-2 mb-4 border border-purple-500/20">
              <Shield size={16} className="text-purple-300" />
              <span className="text-sm font-medium text-purple-300">Secure Admin Access</span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-3">
              Super Admin
              <span className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Portal
              </span>
            </h1>
            
            <p className="text-slate-400 text-lg">
              Sign in to access the administrative dashboard
            </p>
          </div>

          {/* Login Card */}
          <div className="bg-slate-800/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-slate-700/50">
            {/* Features List */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: <Shield size={16} />, text: "Secure Access" },
                { icon: <Crown size={16} />, text: "Admin Controls" },
                { icon: <CheckCircle size={16} />, text: "Full Permissions" },
                { icon: <Sparkles size={16} />, text: "Advanced Features" }
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-2 text-slate-300">
                  <div className="text-purple-400">{feature.icon}</div>
                  <span className="text-xs font-medium">{feature.text}</span>
                </div>
              ))}
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email Field */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-300">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail size={18} className="text-slate-400" />
                  </div>
                  <input
                    type="email"
                    placeholder="Enter your admin email"
                    value={email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                    className={`
                      w-full pl-12 pr-4 py-3 rounded-xl text-sm shadow-sm outline-none transition-all duration-300
                      bg-slate-700/50 text-white placeholder-slate-400 border
                      focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500
                      ${formErrors.email ? 'border-red-500 focus:ring-red-500/50' : 'border-slate-600 hover:border-slate-500'}
                    `}
                  />
                </div>
                {formErrors.email && (
                  <p className="text-red-400 text-xs mt-1 flex items-center space-x-1">
                    <AlertCircle size={12} />
                    <span>{formErrors.email}</span>
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-300">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock size={18} className="text-slate-400" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    required
                    className={`
                      w-full pl-12 pr-12 py-3 rounded-xl text-sm shadow-sm outline-none transition-all duration-300
                      bg-slate-700/50 text-white placeholder-slate-400 border
                      focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500
                      ${formErrors.password ? 'border-red-500 focus:ring-red-500/50' : 'border-slate-600 hover:border-slate-500'}
                    `}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {formErrors.password && (
                  <p className="text-red-400 text-xs mt-1 flex items-center space-x-1">
                    <AlertCircle size={12} />
                    <span>{formErrors.password}</span>
                  </p>
                )}
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-purple-500 bg-slate-700 border-slate-600 rounded focus:ring-purple-500 focus:ring-2"
                  />
                  <span className="text-sm text-slate-300">Remember me</span>
                </label>
                <button
                  type="button"
                  className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                  onClick={() => toast.info("Please contact system administrator")}
                >
                  Forgot password?
                </button>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 group"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <LogIn size={18} />
                    <span>Sign In</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </>
                )}
              </button>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-700"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-slate-800 text-slate-400">Need access?</span>
                </div>
              </div>

              {/* Request Access Link */}
              <div className="text-center">
                <p className="text-sm text-slate-400 mb-3">
                  Don't have super admin access?
                </p>
                <button
                  type="button"
                  onClick={() => router.push('/approval-request')}
                  className="inline-flex items-center space-x-2 text-purple-400 hover:text-purple-300 font-medium transition-colors group"
                >
                  <span>Request Admin Access</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </form>
          </div>

          {/* Security Notice */}
          <div className="mt-8 text-center">
            <div className="inline-flex items-center space-x-2 bg-slate-800/50 backdrop-blur-md rounded-full px-4 py-2 border border-slate-700/50">
              <Shield size={14} className="text-green-400" />
              <span className="text-xs text-slate-400">
                Protected by enterprise-grade security
              </span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
