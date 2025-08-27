import api from "./config";

// Public API functions (no authentication required)
export const publicAPI = {
  // Get all courses
  getCourses: async (params = {}) => {
    try {
      const response = await api.get("/courses/", { params });
      return response.data;
    } catch (error) {
      console.error("Error fetching courses:", error);
      throw error.response?.data || { message: "Failed to get courses" };
    }
  },

  // Get single course
  getCourse: async (id) => {
    try {
      if (!id) throw new Error("Course ID is required");
      const response = await api.get(`/courses/${id}/`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching course with ID ${id}:`, error);
      throw error.response?.data || { message: "Failed to get course" };
    }
  },

  // Get popular courses
  getPopularCourses: async () => {
    try {
      const response = await api.get("/courses/popular/");
      return response.data;
    } catch (error) {
      console.error("Error fetching popular courses:", error);
      throw error.response?.data || { message: "Failed to get popular courses" };
    }
  },

  // Send contact message
  sendContactMessage: async (messageData) => {
    try {
      if (!messageData) throw new Error("Message data is required");
      // Log qo‘shib, so‘rov URLini tekshirish uchun
      console.log("Sending to URL:", api.defaults.baseURL + "/contact/");
      const response = await api.post("/contact/", messageData);
      console.log("Contact message sent successfully:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error sending contact message:", error);
      throw error.response?.data || { message: "Failed to send message" };
    }
  },

  // Get testimonials/reviews
  getTestimonials: async () => {
    try {
      const response = await api.get("/testimonials/");
      return response.data;
    } catch (error) {
      console.error("Error fetching testimonials:", error);
      throw error.response?.data || { message: "Failed to get testimonials" };
    }
  },

  // Get statistics
  getStatistics: async () => {
    try {
      const response = await api.get("/statistics/");
      return response.data;
    } catch (error) {
      console.error("Error fetching statistics:", error);
      throw error.response?.data || { message: "Failed to get statistics" };
    }
  },
};  