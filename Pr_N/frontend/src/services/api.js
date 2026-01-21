import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Authentication APIs
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getCurrentUser: () => api.get('/auth/me')
};

// Booking APIs
export const bookingAPI = {
  createBooking: (formData) => {
    return axios.post(`${API_URL}/api/booking/create`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
  },
  getAllBookings: () => api.get('/booking/all'),
  getUserBookings: () => api.get('/booking/user'),
  updateStatus: (data) => api.put('/booking/update-status', data),
  getNearbyAmbulances: (lat, lng) => api.get(`/booking/ambulances/nearby?lat=${lat}&lng=${lng}`),
  getAllAmbulances: () => api.get('/booking/ambulances/all'),
  updateAmbulanceLocation: (data) => api.put('/booking/ambulance/location', data)
};

export default api;
