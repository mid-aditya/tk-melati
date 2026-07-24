import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    return Promise.reject(err);
  }
);

// Auth
export const login = (username, password) => api.post('/auth/login', { username, password });

// News
export const getNews = (params) => api.get('/news', { params });
export const getNewsItem = (id) => api.get(`/news/${id}`);
export const createNews = (data) => api.post('/news', data);
export const updateNews = (id, data) => api.put(`/news/${id}`, data);
export const deleteNews = (id) => api.delete(`/news/${id}`);

// Gallery
export const getGalleryItems = (params) => api.get('/gallery', { params });
export const getGalleryItem = (id) => api.get(`/gallery/${id}`);
export const createGalleryItem = (data) => api.post('/gallery', data);
export const updateGalleryItem = (id, data) => api.put(`/gallery/${id}`, data);
export const deleteGalleryItem = (id) => api.delete(`/gallery/${id}`);

// Programs
export const getPrograms = (params) => api.get('/programs', { params });
export const getProgram = (id) => api.get(`/programs/${id}`);
export const createProgram = (data) => api.post('/programs', data);
export const updateProgram = (id, data) => api.put(`/programs/${id}`, data);
export const deleteProgram = (id) => api.delete(`/programs/${id}`);

// Teachers
export const getTeachers = (params) => api.get('/teachers', { params });
export const createTeacher = (data) => api.post('/teachers', data);
export const updateTeacher = (id, data) => api.put(`/teachers/${id}`, data);
export const deleteTeacher = (id) => api.delete(`/teachers/${id}`);

// Testimonials
export const getTestimonials = (params) => api.get('/testimonials', { params });
export const createTestimonial = (data) => api.post('/testimonials', data);
export const updateTestimonial = (id, data) => api.put(`/testimonials/${id}`, data);
export const deleteTestimonial = (id) => api.delete(`/testimonials/${id}`);

// FAQ
export const getFaqItems = (params) => api.get('/faq', { params });
export const createFaqItem = (data) => api.post('/faq', data);
export const updateFaqItem = (id, data) => api.put(`/faq/${id}`, data);
export const deleteFaqItem = (id) => api.delete(`/faq/${id}`);

// Calendar
export const getCalendarEvents = (params) => api.get('/calendar', { params });
export const createCalendarEvent = (data) => api.post('/calendar', data);
export const updateCalendarEvent = (id, data) => api.put(`/calendar/${id}`, data);
export const deleteCalendarEvent = (id) => api.delete(`/calendar/${id}`);

// Achievements
export const getAchievements = (params) => api.get('/achievements', { params });
export const createAchievement = (data) => api.post('/achievements', data);
export const updateAchievement = (id, data) => api.put(`/achievements/${id}`, data);
export const deleteAchievement = (id) => api.delete(`/achievements/${id}`);

// Downloads
export const getDownloads = (params) => api.get('/downloads', { params });
export const createDownload = (data) => api.post('/downloads', data);
export const updateDownload = (id, data) => api.put(`/downloads/${id}`, data);
export const deleteDownload = (id) => api.delete(`/downloads/${id}`);

// PPDB
export const getPpdbRegistrations = (params) => api.get('/ppdb', { params });
export const updatePpdbRegistration = (id, data) => api.put(`/ppdb/${id}`, data);
export const deletePpdbRegistration = (id) => api.delete(`/ppdb/${id}`);

// Contact
export const getContactMessages = (params) => api.get('/contact', { params });
export const sendContactMessage = (data) => api.post('/contact', data);
export const deleteContactMessage = (id) => api.delete(`/contact/${id}`);

// Upload
export const uploadFile = (file) => {
  const form = new FormData();
  form.append('file', file);
  return api.post('/upload', form, { headers: { 'Content-Type': 'multipart/form-data' } });
};

// Site config
export const getSiteConfig = () => api.get('/config');
export const updateSiteConfig = (data) => api.put('/config', data);

export default api;