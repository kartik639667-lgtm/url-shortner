import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000',
});

export const shortenUrl = (originalUrl) =>
  api.post('/api/urls', { originalUrl });

export const getAllUrls = () =>
  api.get('/api/urls');

export const deleteUrl = (id) =>
  api.delete(`/api/urls/${id}`);

export const getShortUrl = (shortCode) =>
  `${import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'}/${shortCode}`;