import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // your backend URL
});

// Add interceptor to attach token from localStorage to all requests
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth APIs
export const loginUser = (data) => API.post("/auth/login", data);
export const registerUser = (data) => API.post("/auth/register", data);

// Get stored user from localStorage
export const getStoredUser = () => {
  const userStr = localStorage.getItem("user");
  return userStr ? JSON.parse(userStr) : null;
};

// Doctors
export const getDoctors = () => API.get("/doctors");

// Appointments
export const getAppointments = () => API.get("/appointments");
export const getMyAppointments = () => API.get("/appointments/my-appointments");
export const getDoctorAppointments = () => API.get("/appointments/doctor-appointments");
export const getDoctorProfile = () => API.get("/appointments/doctor-profile");
export const getDoctorStats = () => API.get("/appointments/doctor-stats");
export const bookAppointment = (data) => API.post("/appointments/book", data);
export const updateAppointment = (id, data) => API.put(`/appointments/${id}`, data);
export const cancelAppointment = (id) => API.put(`/appointments/${id}`, { status: "cancelled" });
export const markArrived = (id) => API.post(`/appointments/${id}/arrive`);

// Slots
export const getSlots = (doctorId, date) => API.get("/slots", { params: { doctorId, date } });

// Patients
export const getPatients = () => API.get("/patients");
export const getPatient = (id) => API.get(`/patients/${id}`);
export const createPatient = (data) => API.post("/patients", data);
export const updatePatient = (id, data) => API.put(`/patients/${id}`, data);
export const deletePatient = (id) => API.delete(`/patients/${id}`);
export const searchPatients = (query) => API.get("/patients/search", { params: { q: query } });

// Reports
export const getAppointmentsReport = () => API.get("/appointments/report");

export default API;

