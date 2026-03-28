import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api/';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const fetchProjects = () => api.get('projects/');
export const fetchSkills = () => api.get('skills/');
export const fetchExperience = () => api.get('experience/');
export const submitContactForm = (data) => api.post('contact/', data);

export default api;
