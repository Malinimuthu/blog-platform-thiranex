import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// நாம் லாகின் செய்திருந்தால், ஒவ்வொரு ரிக்வஸ்ட்டிலும் டோக்கனை தானாக சேர்க்கும் மிடில்வேர்
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;