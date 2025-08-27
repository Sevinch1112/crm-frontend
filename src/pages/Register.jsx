"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { User, Mail, Phone, Lock, Eye, EyeOff } from "lucide-react"
import { authAPI } from "../api/auth" // axios orqali register funksiyasi
import Button from "../components/Button"
import Card from "../components/Card"
import Notification from "../components/Notification"

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    role: "",
    phone: "",
    password: "",
    password_confirm: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false)
  const [notification, setNotification] = useState({ show: false, type: "", message: "" })
  const [isLoading, setIsLoading] = useState(false)

  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Parolni tekshirish
    if (formData.password !== formData.password_confirm) {
      setNotification({ show: true, type: "error", message: "Parollar mos kelmaydi" })
      return
    }

    if (!["student", "employee"].includes(formData.role)) {
      setNotification({ show: true, type: "error", message: "Role tanlanmagan yoki noto‘g‘ri" })
      return
    }

    const payload = {
      username: formData.username,
      first_name: formData.first_name,
      last_name: formData.last_name,
      email: formData.email,
      role: formData.role,
      phone: formData.phone,
      password: formData.password,
      password2: formData.password_confirm, // backend serializer kutadi
    }

    setIsLoading(true)
    setNotification({ show: false, type: "", message: "" })

    try {
      const response = await authAPI.register(payload)

      // Agar backend token qaytarsa localStorage-ga saqlash
      if (response.access && response.refresh) {
        localStorage.setItem("accessToken", response.access)
        localStorage.setItem("refreshToken", response.refresh)
      }

      setNotification({ show: true, type: "success", message: "Muvaffaqiyatli ro'yxatdan o'tdingiz!" })

      // Dashboard-ga yo'naltirish
      setTimeout(() => navigate("/dashboard", { replace: true }), 1000)
    } catch (err) {
      setNotification({
        show: true,
        type: "error",
        message:
          err.response?.data?.password ||
          err.response?.data?.role ||
          err.response?.data?.non_field_errors?.[0] ||
          err.message ||
          "Ro'yxatdan o'tishda xato",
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
        <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">Ro'yxatdan o'tish</h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Yoki <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">mavjud hisobingizga kiring</Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username */}
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  value={formData.username}
                  onChange={handleChange}
                  className="input-field pl-10"
                  placeholder="Username"
                />
              </div>
            </div>

            {/* First & Last Name */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="first_name" className="block text-sm font-medium text-gray-700">Ism</label>
                <input id="first_name" name="first_name" type="text" required value={formData.first_name} onChange={handleChange} className="input-field" placeholder="Ismingiz" />
              </div>
              <div>
                <label htmlFor="last_name" className="block text-sm font-medium text-gray-700">Familiya</label>
                <input id="last_name" name="last_name" type="text" required value={formData.last_name} onChange={handleChange} className="input-field" placeholder="Familiyangiz" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} className="input-field" placeholder="Email manzilingiz" />
            </div>

            {/* Role */}
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700">Role</label>
              <select id="role" name="role" required value={formData.role} onChange={handleChange} className="input-field">
                <option value="">Tanlang</option>
                <option value="student">Student</option>
                <option value="employee">Employee</option>
              </select>
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Telefon raqam</label>
              <input id="phone" name="phone" type="tel" required value={formData.phone} onChange={handleChange} className="input-field" placeholder="+998901234567" />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Parol</label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="input-field pr-10"
                  placeholder="Parolingiz"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
                </button>
              </div>
            </div>

            {/* Password Confirm */}
            <div>
              <label htmlFor="password_confirm" className="block text-sm font-medium text-gray-700">Parolni tasdiqlang</label>
              <div className="relative">
                <input
                  id="password_confirm"
                  name="password_confirm"
                  type={showPasswordConfirm ? "text" : "password"}
                  required
                  value={formData.password_confirm}
                  onChange={handleChange}
                  className="input-field pr-10"
                  placeholder="Parolni qayta kiriting"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                >
                  {showPasswordConfirm ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <div>
              <Button type="submit" variant="primary" size="lg" loading={isLoading} className="w-full">
                {isLoading ? "Ro'yxatdan o'tish..." : "Ro'yxatdan o'tish"}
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

export default Register
