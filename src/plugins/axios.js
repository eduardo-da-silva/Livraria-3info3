import axios from 'axios';

const token = localStorage.getItem('psg_auth_token');

axios.defaults.baseURL = 'https://livraria-marrcandre-2024.onrender.com/api';
if (token) {
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}
