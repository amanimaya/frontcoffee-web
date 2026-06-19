import api from './axios';
import { extractData, normalizeCafeInfo } from './mappers';

export async function getCafeInfo() {
  const response = await api.get('/api/cafe-info');
  const data = extractData(response);
  const item = Array.isArray(data) ? data[0] : data;
  return normalizeCafeInfo(item);
}

export async function createCafeInfo(data) {
  const response = await api.post('/api/cafe-info', data);
  return normalizeCafeInfo(extractData(response));
}

export async function updateCafeInfo(id, data) {
  const response = await api.put(`/api/cafe-info/${id}`, data);
  return normalizeCafeInfo(extractData(response));
}
