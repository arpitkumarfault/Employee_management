'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useTheme } from '../../../../Context/ThemeContext'
import toast from 'react-hot-toast'
import Image from 'next/image'
import signup from '../../../../src/images/signup.png'
import axios from 'axios'
import { 
  User, 
  Mail, 
  Building, 
  Users, 
  UserCheck, 
  Crown,
  CheckCircle,
  ArrowLeft,
  Shield,
  Send,
  Clock,
  FileText,
  Sparkles
} from 'lucide-react'

interface FormData {
  username: string
  email: string
  role: string
  department: string
  companyName: string
  superAdminName: string
}

interface FormErrors {
  [key: string]: string
}

interface Step {
  id: number
  title: string
  fields: (keyof FormData)[]
  icon: React.ComponentType<{ size?: number }>
}

interface ColorTheme {
  primary: string
  secondary: string
  tertiary: string
  accent: string
  fourth: string
}

export default function ApprovalRequestPage(): JSX.Element {
  const { colors }: { colors: ColorTheme } = useTheme()
  const router = useRouter()
  const [successMessage, setSuccessMessage] = useState<boolean>(false)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [currentStep, setCurrentStep] = useState<number>(1)

  const [formData, setFormData] = useState<FormData>({
    username: '',
    email: '',
    role: '',
    department: '',
    companyName: '',
    superAdminName: '',
  })

  const [formErrors, setFormErrors] = useState<FormErrors>({})

  const validateField = (name: keyof FormData, value: string): void => {
    const errors = { ...formErrors }
    
    switch (name) {
      case 'username':
        if (value.length < 2) {
          errors[name] = 'Name must be at least 2 characters'
        } else {
          delete errors[name]
        }
        break
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(value)) {
          errors[name] = 'Please enter a valid email address'
        } else {
          delete errors[name]
        }
        break
      case 'companyName':
        if (value.length < 2) {
          errors[name] = 'Company name is required'
        } else {
          delete errors[name]
        }
        break
      default:
        if (!value.trim()) {
          errors[name] = 'This field is required'
        } else {
          delete errors[name]
        }
    }
    
    setFormErrors(errors)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    validateField(name as keyof FormData, value)
  }

  const handleApprovalRequest = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault()

    if (!formData.role) {
      toast.error('Please select a role')
      return
    }

    // Validate all fields
    Object.keys(formData).forEach(key => {
      validateField(key as keyof FormData, formData[key as keyof FormData])
    })

    if (Object.keys(formErrors).length > 0) {
      toast.error('Please fix the errors in the form')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await axios.post('/api/users/approval-request', {
        username: formData.username,
        email: formData.email,
        role: formData.role,
        department: formData.department,
        company: formData.companyName,
        superadminname: formData.superAdminName,
      })

      if (response.status === 201) {
        toast.success('Approval request submitted successfully')
        setSuccessMessage(true)
        setTimeout(() => {
          setSuccessMessage(false)
          router.push('/')
        }, 5000)
      }
    } catch (error: any) {
      console.error(error)
      toast.error(error.response?.data?.message || 'Submission failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  const steps: Step[] = [
    { 
      id: 1, 
      title: 'Personal Info', 
      fields: ['username', 'email'],
      icon: User
    },
    { 
      id: 2, 
      title: 'Role & Department', 
      fields: ['role', 'department'],
      icon: Users
    },
    { 
      id: 3, 
      title: 'Company Details', 
      fields: ['companyName', 'superAdminName'],
      icon: Building
    }
  ]

  const getCurrentStepFields = (): (keyof FormData)[] => {
    const step = steps.find(s => s.id === currentStep)
    return step?.fields || []
  }

  const canProceedToNextStep = (): boolean => {
    const stepFields = getCurrentStepFields()
    return stepFields.every(field => 
      formData[field].trim() !== '' && !formErrors[field]
    )
  }

  const getCompletionPercentage = (): number => {
    const totalFields = Object.keys(formData).length
    const completedFields = Object.values(formData).filter(value => value.trim() !== '').length
    return Math.round((completedFields / totalFields) * 100)
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-purple-500/5 to-blue-500/5 rounded-full blur-3xl animate-spin-slow"></div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col lg:flex-row">
        {/* Left Section - Enhanced */}
        <div className="lg:w-1/2 relative flex flex-col justify-between p-8 lg:p-12 text-white bg-gradient-to-br from-purple-600/90 via-blue-600/90 to-indigo-700/90 backdrop-blur-xl">
          {/* Back Button */}
          <button
            onClick={() => router.push('/')}
            className="absolute top-6 left-6 p-3 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all duration-300 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
          </button>

          {/* Content */}
          <div className="space-y-6 mt-16 lg:mt-0">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2">
              <Shield size={16} />
              <span className="text-sm font-medium">Secure Registration</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              Request
              <span className="block bg-gradient-to-r from-yellow-200 to-yellow-400 bg-clip-text text-transparent">
                Approval
              </span>
            </h1>
            
            <p className="text-lg lg:text-xl text-purple-100 max-w-md leading-relaxed">
              Join our Employee Management System by submitting your approval request. 
              Our administrators will review and process your application.
            </p>

            {/* Features List */}
            <div className="space-y-3 mt-8">
              {[
                'Secure access control',
                'Role-based permissions',
                'Real-time notifications',
                'Professional dashboard'
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle size={16} className="text-green-300" />
                  <span className="text-purple-100">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Illustration */}
          <div className="mt-8 lg:mt-auto">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent rounded-2xl"></div>
              <Image 
                src={signup} 
                alt="Approval Illustration" 
                className="object-contain w-full h-auto rounded-2xl relative z-10" 
              />
            </div>
          </div>
        </div>

        {/* Right Section - Enhanced Form */}
        <div className="lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-md">
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-slate-300">
                  Progress: {getCompletionPercentage()}%
                </span>
                <div className="flex items-center space-x-1">
                  <Sparkles size={16} className="text-yellow-400" />
                  <span className="text-sm text-slate-300">Step {currentStep}/3</span>
                </div>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${getCompletionPercentage()}%` }}
                ></div>
              </div>
            </div>

            {/* Form Card */}
            <div className="bg-slate-800/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-slate-700/50">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl mb-4">
                  <FileText size={24} className="text-white" />
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                  Create Account Request
                </h2>
                <p className="text-slate-400">
                  Fill in your details to request system access
                </p>
              </div>

              {/* Step Indicator */}
              <div className="flex items-center justify-center space-x-4 mb-8">
                {steps.map((step, index) => {
                  const StepIcon = step.icon
                  return (
                    <div key={step.id} className="flex items-center">
                      <div className={`
                        flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300
                        ${currentStep >= step.id 
                          ? 'bg-gradient-to-r from-purple-500 to-blue-500 border-purple-500 text-white' 
                          : 'border-slate-600 text-slate-400 bg-slate-700/50'
                        }
                      `}>
                        <StepIcon size={16} />
                      </div>
                      {index < steps.length - 1 && (
                        <div className={`w-8 h-0.5 mx-2 transition-all duration-300 ${
                          currentStep > step.id ? 'bg-gradient-to-r from-purple-500 to-blue-500' : 'bg-slate-600'
                        }`} />
                      )}
                    </div>
                  )
                })}
              </div>

              <form onSubmit={handleApprovalRequest} className="space-y-6">
                {/* Step 1: Personal Information */}
                {currentStep === 1 && (
                  <div className="space-y-6 animate-fade-in">
                    <h3 className="text-lg font-semibold text-white mb-4">Personal Information</h3>
                    <EnhancedInputField
                      label="Full Name"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      icon={<User size={18} />}
                      placeholder="Enter your full name"
                      error={formErrors.username}
                    />
                    <EnhancedInputField
                      label="Email Address"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      icon={<Mail size={18} />}
                      placeholder="Enter your email"
                      error={formErrors.email}
                    />
                  </div>
                )}

                {/* Step 2: Role & Department */}
                {currentStep === 2 && (
                  <div className="space-y-6 animate-fade-in">
                    <h3 className="text-lg font-semibold text-white mb-4">Role & Department</h3>
                    <EnhancedSelectField
                      label="Select Role"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      icon={<UserCheck size={18} />}
                      options={[
                        { value: 'employee', label: 'Employee' },
                        { value: 'manager', label: 'Manager' },
                        { value: 'hr', label: 'HR' }
                      ]}
                      error={formErrors.role}
                    />
                    <EnhancedInputField
                      label="Department"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      icon={<Users size={18} />}
                      placeholder="e.g., Engineering, Marketing"
                      error={formErrors.department}
                    />
                  </div>
                )}

                {/* Step 3: Company Details */}
                {currentStep === 3 && (
                  <div className="space-y-6 animate-fade-in">
                    <h3 className="text-lg font-semibold text-white mb-4">Company Details</h3>
                    <EnhancedInputField
                      label="Company Name"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      icon={<Building size={18} />}
                      placeholder="Enter company name"
                      error={formErrors.companyName}
                    />
                    <EnhancedInputField
                      label="Super Admin Name"
                      name="superAdminName"
                      value={formData.superAdminName}
                      onChange={handleChange}
                      icon={<Crown size={18} />}
                      placeholder="Enter super admin name"
                      error={formErrors.superAdminName}
                    />
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex space-x-4 pt-4">
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={() => setCurrentStep(currentStep - 1)}
                      className="flex-1 py-3 px-6 rounded-xl border border-slate-600 text-slate-300 font-medium hover:bg-slate-700/50 transition-all duration-300"
                    >
                      Previous
                    </button>
                  )}
                  
                  {currentStep < 3 ? (
                    <button
                      type="button"
                      onClick={() => canProceedToNextStep() && setCurrentStep(currentStep + 1)}
                      disabled={!canProceedToNextStep()}
                      className={`flex-1 py-3 px-6 rounded-xl font-medium transition-all duration-300 ${
                        canProceedToNextStep()
                          ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:shadow-lg hover:shadow-purple-500/25'
                          : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      Next Step
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting || Object.keys(formErrors).length > 0}
                      className="flex-1 py-3 px-6 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-medium hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          <span>Submit Request</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                <div className="text-center pt-6 border-t border-slate-700/50">
                  <p className="text-sm text-slate-400">
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => router.push('/')}
                      className="text-purple-400 hover:text-purple-300 font-medium transition-colors duration-300"
                    >
                      Sign in here
                    </button>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal - Enhanced */}
      {successMessage && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4 bg-black/50 backdrop-blur-md">
          <div className="bg-white rounded-3xl p-8 shadow-2xl border border-green-200 text-center max-w-md w-full mx-auto animate-scale-up">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={32} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Request Submitted!</h3>
            <p className="text-gray-600 mb-6">
              Your approval request has been submitted successfully. You'll receive an email notification once it's reviewed.
            </p>
            <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
              <Clock size={16} />
              <span>Redirecting to login page...</span>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scale-up {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-scale-up { animation: scale-up 0.3s ease-out; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
      `}</style>
    </div>
  )
}

// Enhanced Input Field Component
interface EnhancedInputFieldProps {
  label: string
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  icon: React.ReactNode
  placeholder: string
  error?: string
  type?: string
}

function EnhancedInputField({
  label,
  name,
  value,
  onChange,
  icon,
  placeholder,
  error,
  type = 'text',
}: EnhancedInputFieldProps): JSX.Element {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-sm font-medium text-slate-300">
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
          {icon}
        </div>
        <input
          type={type}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          className={`
            w-full pl-12 pr-4 py-3 rounded-xl text-sm shadow-sm outline-none transition-all duration-300
            bg-slate-700/50 text-white placeholder-slate-400 border
            focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500
            ${error ? 'border-red-500 focus:ring-red-500/50' : 'border-slate-600 hover:border-slate-500'}
          `}
        />
      </div>
      {error && (
        <p className="text-red-400 text-xs mt-1 flex items-center space-x-1">
          <span>⚠</span>
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}

// Enhanced Select Field Component
interface SelectOption {
  value: string
  label: string
}

interface EnhancedSelectFieldProps {
  label: string
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
  icon: React.ReactNode
  options: SelectOption[]
  error?: string
}

function EnhancedSelectField({
  label,
  name,
  value,
  onChange,
  icon,
  options,
  error,
}: EnhancedSelectFieldProps): JSX.Element {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-sm font-medium text-slate-300">
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
          {icon}
        </div>
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          required
          className={`
            w-full pl-12 pr-4 py-3 rounded-xl text-sm shadow-sm outline-none transition-all duration-300
            bg-slate-700/50 text-white border appearance-none cursor-pointer
            focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500
            ${error ? 'border-red-500 focus:ring-red-500/50' : 'border-slate-600 hover:border-slate-500'}
          `}
        >
          <option value="" disabled className="text-slate-400">
            -- Choose a role --
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value} className="bg-slate-800 text-white">
              {option.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
          <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && (
        <p className="text-red-400 text-xs mt-1 flex items-center space-x-1">
          <span>⚠</span>
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}
