const API_BASE_URL = 'http://127.0.0.1:8000/api';

const api = window.axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const isLogin = error.config && error.config.url === '/login';
        if (error.response && error.response.status === 401 && !isLogin) {
            localStorage.removeItem('token');
            localStorage.removeItem('admin');
            window.location.hash = '#/login';
        }
        return Promise.reject(error);
    }
);

export default api;