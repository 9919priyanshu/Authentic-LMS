import axios from "axios";

// 1️⃣ Base URL from .env
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// 2️⃣ Create Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
});

// 3️⃣ Get token from localStorage
const getToken = () => localStorage.getItem("token")?.replaceAll('"', "");

// 4️⃣ Generic request function
const request = async (method, url, data = null, params = {}) => {
  try {
    const token = getToken();
    const isFormData = data instanceof FormData;

    const headers = {
      ...(token && { Authorization: `Bearer ${token}` }), // ✅ FIXED
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
    };

    const response = await api({
      method,
      url,
      data,
      params,
      headers,
    });

    return response.data;
  } catch (error) {
    console.error(`Error in ${method.toUpperCase()} ${url}:`, error);

    // Logout if token invalid
    if (
      error.response?.data?.message === "Unauthenticated." ||
      error.response?.data?.msg === "Token is not valid"
    ) {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      window.location.href = "/";
    }

    throw error.response?.data || "An error occurred";
  }
};

// 5️⃣ Export ready-to-use API functions
export const apiService = {
  get: (url, params = {}) => request("get", url, null, params),
  post: (url, data) => request("post", url, data),
  put: (url, data) => request("put", url, data),
  delete: (url) => request("delete", url),
};
