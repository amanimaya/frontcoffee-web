import api from './axios';
import { extractData, normalizeMenuItem, normalizeMenuItems } from './mappers';

const multipartHeaders = { 'Content-Type': 'multipart/form-data' };

export async function getMenus() {
  const response = await api.get('/api/menu');
  return normalizeMenuItems(extractData(response));
}

export async function getMenuById(id) {
  const response = await api.get(`/api/menu/${id}`);
  return normalizeMenuItem(extractData(response));
}

export async function getMenusByCategory(category) {
  const response = await api.get(`/api/menu/category/${encodeURIComponent(category)}`);
  return normalizeMenuItems(extractData(response));
}

export async function getBestMenus() {
  const response = await api.get('/api/menu/best');
  return normalizeMenuItems(extractData(response));
}

export async function createMenu(formData) {
  const response = await api.post('/api/menu', formData, { headers: multipartHeaders });
  return normalizeMenuItem(extractData(response));
}

export async function updateMenu(id, formData) {
  const response = await api.put(`/api/menu/${id}`, formData, { headers: multipartHeaders });
  return normalizeMenuItem(extractData(response));
}

export async function deleteMenu(id) {
  await api.delete(`/api/menu/${id}`);
}

export async function updateBestStatus(id, best) {
  const response = await api.patch(`/api/menu/best/${id}`, { best });
  const data = extractData(response);
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { id, featured: Boolean(best) };
  }
  return normalizeMenuItem(data);
}

/**
 * Build FormData for menu create/update
 */
export function buildMenuFormData({ name, description, price, category, image, best }) {
  const formData = new FormData();
  formData.append('name', name);
  formData.append('description', description);
  formData.append('price', String(price));
  formData.append('category', category.toLowerCase());
  if (best !== undefined) formData.append('best', String(best));
  if (image instanceof File) formData.append('image', image);
  return formData;
}
