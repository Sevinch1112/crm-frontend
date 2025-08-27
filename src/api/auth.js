// auth.js
import api from "./config"

// Authentication API functions
export const authAPI = {
  // Login user
  login: async (credentials) => {
    try {
      // Backend login endpoint: /api/user/login/
      const response = await api.post("/user/login/", credentials)
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Login failed" }
    }
  },

  // Register user — backendga moslandi
  register: async (userData) => {
    try {
      // Backend register endpoint: /api/user/register/
      const response = await api.post("/user/register/", userData)
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Registration failed" }
    }
  },

  // Refresh token
  refreshToken: async (refreshToken) => {
    try {
      const response = await api.post("/auth/token/refresh/", {
        refresh: refreshToken,
      })
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Token refresh failed" }
    }
  },

  // Get current user profile
  getProfile: async () => {
    try {
      const response = await api.get("/auth/profile/")
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to get profile" }
    }
  },

  // Update user profile
  updateProfile: async (profileData) => {
    try {
      const response = await api.patch("/auth/profile/", profileData)
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to update profile" }
    }
  },

  // Change password
  changePassword: async (passwordData) => {
    try {
      const response = await api.post("/auth/change-password/", passwordData)
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to change password" }
    }
  },

  // Logout
  logout: async () => {
    try {
      const response = await api.post("/auth/logout/")
      return response.data
    } catch (error) {
      return { message: "Logged out" }
    }
  },
}
