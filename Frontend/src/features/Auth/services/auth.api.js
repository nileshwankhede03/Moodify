import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth';

const api = axios.create({ baseURL: API_URL, withCredentials: true });

export const login = async ({email, password}) => {
  try {
    const response = await api.post('/login', { email, password });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error('Network error');
  }
};

export const register = async ({username, email, password}) => {
  try {
    const response = await api.post('/register', { username, email, password });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error('Network error');
  }     
};

export const logout = async () => {
  try {
    await api.post('/logout');
  } catch (error) {
    throw error.response ? error.response.data : new Error('Network error');
  }
};

export const getCurrentUser = async () => {
  try {
    const response = await api.get('/me');
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error('Network error');
  }
};