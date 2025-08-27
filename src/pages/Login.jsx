"use client"

import { useState } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { Eye, EyeOff, User, Lock } from "lucide-react"
import { authAPI } from "../api/auth" // auth.js faylidan import
import Button from "../components/Button"
import Card from "../components/Card"
import Notification from "../components/Notification"

const Login = () => {
  const [formData, setFormData] = useState({
    identifier: "", // email yoki username
    password: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [notification, setNotification] = useState({ show: false, type: "info", message: "" })
  const [isLoading, setIsLoading] = useState(false)

  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || "/dashboard"

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setNotification({ show: false, type: "info", message: "" })

    try {
      // Backend kutgan formatga moslab yuboramiz
      const payload = {
        username: formData.identifier, // backend email ham qo‘llab-quvvatlasa "email" deb yuboring
        password: formData.password,
      }

      const data = await authAPI.login(payload)

      // Tokenlarni localStorage-ga saqlash
      localStorage.setItem("access_token", data.access)
      localStorage.setItem("refresh_token", data.refresh)

      setNotification({
        show: true,
        type: "success",
        message: "Muvaffaqiyatli tizimga kirdingiz!",
      })

      // Dashboard yoki redirect path-ga yo‘naltirish
      setTimeout(() => {
        navigate(from, { replace: true })
      }, 1000)
    } catch (error) {
      setNotification({
        show: true,
        type: "error",
        message: error?.response?.data?.detail || error?.message || "Login failed",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="h-12 w-12 bg-primary-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">E</span>
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">Tizimga kirish</h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Yoki{" "}
          <Link to="/register" className="font-medium text-primary-600 hover:text-primary-500">
            yangi hisob yarating
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="identifier" className="block text-sm font-medium text-gray-700">
                Username yoki Email
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="identifier"
                  name="identifier"
                  type="text"
                  required
                  value={formData.identifier}
                  onChange={handleChange}
                  className="input-field pl-10"
                  placeholder="Username yoki Email kiriting"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Parol
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="input-field pl-10 pr-10"
                  placeholder="Parolingizni kiriting"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" /> : <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">Eslab qolish</label>
              </div>
              <div className="text-sm">
                <Link to="/forgot-password" className="font-medium text-primary-600 hover:text-primary-500">Parolni unutdingizmi?</Link>
              </div>
            </div>

            <div>
              <Button type="submit" variant="primary" size="lg" loading={isLoading} className="w-full">
                {isLoading ? "Kirish..." : "Kirish"}
              </Button>
            </div>
          </form>
        </Card>
      </div>

      <Notification
        type={notification.type}
        message={notification.message}
        isVisible={notification.show}
        onClose={() => setNotification({ ...notification, show: false })}
      />
    </div>
  )
}

export default Login
