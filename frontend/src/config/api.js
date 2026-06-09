const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

export const API_ENDPOINTS = {
    AUTHENTICATE: `${API_BASE_URL}/authenticate`,
    LOGOUT: `${API_BASE_URL}/logout`,
    DASHBOARD: `${API_BASE_URL}/admin/dashboard`,
    SERVICES: `${API_BASE_URL}/admin/services`,
    TEMP_IMAGES: `${API_BASE_URL}/admin/temp-images`,
};

export default API_BASE_URL;
