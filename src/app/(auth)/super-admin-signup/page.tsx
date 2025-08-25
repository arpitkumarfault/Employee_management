'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTheme } from '../../../../Context/ThemeContext'
import toast from 'react-hot-toast'
import axios from 'axios'

export default function SuperAdminSignup() {
  const { colors } = useTheme()
  const router = useRouter()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    companyName: '',
    password: '',
    reason: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      document: e.target.files ? e.target.files[0] : null,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
      await axios
        .post(
          '/api/users/signup-super-admin',
          {
            name: formData.name,
            email: formData.email,
            password: formData.password,
            reason: formData.reason,
            companyName: formData.companyName,
          },
          {
            headers: {
              'Content-Type': 'application/json',
            },
            withCredentials: true,
          },
        )
        .then(() => {
          setTimeout(() => {
            toast.success('Successfully registered super admin')
          }, 200)
          router.push('/super-admin-signin')
        })
        .catch((error) => {
          toast.error(error.message)
        })
    
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ backgroundColor: colors.primary }}>
      <div
        className="w-full max-w-lg space-y-6 rounded-xl shadow-lg p-8"
        style={{
          backgroundColor: colors.fourth,
          border: `1px solid ${colors.secondary}`,
        }}
      >
        <h2 className="text-3xl font-bold text-center" style={{ color: colors.tertiary }}>
          Super Admin Register
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm mb-1" style={{ color: colors.tertiary }}>
              Full Name
            </label>
            <input
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md outline-none text-sm"
              style={{
                backgroundColor: colors.primary,
                color: colors.tertiary,
                border: `1px solid ${colors.secondary}`,
              }}
            />
          </div>
          <div>
            <label className="block text-sm mb-1" style={{ color: colors.tertiary }}>
              Company Email
            </label>
            <input
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md outline-none text-sm"
              style={{
                backgroundColor: colors.primary,
                color: colors.tertiary,
                border: `1px solid ${colors.secondary}`,
              }}
            />
          </div>

          {/* Company name */}
          <div>
            <label className="block text-sm mb-1" style={{ color: colors.tertiary }}>
              Company Name
            </label>
            <input
              name="companyName"
              type="text"
              required
              value={formData.companyName}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md outline-none text-sm"
              style={{
                backgroundColor: colors.primary,
                color: colors.tertiary,
                border: `1px solid ${colors.secondary}`,
              }}
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm mb-1" style={{ color: colors.tertiary }}>
              Password
            </label>
            <input
              name="password"
              type="password"
              required
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md outline-none text-sm"
              style={{
                backgroundColor: colors.primary,
                color: colors.tertiary,
                border: `1px solid ${colors.secondary}`,
              }}
            />
          </div>

          {/* Reason */}
          <div>
            <label className="block text-sm mb-1" style={{ color: colors.tertiary }}>
              Reason for Super Admin Access
            </label>
            <textarea
              name="reason"
              required
              rows={3}
              value={formData.reason}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md outline-none text-sm"
              style={{
                backgroundColor: colors.primary,
                color: colors.tertiary,
                border: `1px solid ${colors.secondary}`,
              }}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 cursor-pointer rounded-md font-medium"
            style={{ backgroundColor: colors.secondary, color: colors.tertiary }}
          >
            Submit
          </button>
          <p className="text-sm text-center" style={{ color: colors.tertiary }}>
            Already have an account?{' '}
            <span
              onClick={() => router.push('/')}
              className="font-semibold cursor-pointer underline hover:text-opacity-80"
              style={{ color: colors.accent }}
            >
              Please go on User login
            </span>
          </p>
        </form>
      </div>
    </div>
  )
}
