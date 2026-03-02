import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api', // Match backend port
});

API.interceptors.request.use((req) => {
    if (localStorage.getItem('userInfo')) {
        req.headers.Authorization = `Bearer ${JSON.parse(localStorage.getItem('userInfo')).token}`;
    }
    return req;
});

export default API;
