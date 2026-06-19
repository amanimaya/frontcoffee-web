import api from './axios';
import { extractData, normalizeGalleryItem, normalizeGalleryItems } from './mappers';

const multipartHeaders = { 'Content-Type': 'multipart/form-data' };

export async function getGallery() {
  const response = await api.get('/api/gallery');
  return normalizeGalleryItems(extractData(response));
}

export async function createGalleryItem(formData) {
  const response = await api.post('/api/gallery', formData, { headers: multipartHeaders });
  return normalizeGalleryItem(extractData(response));
}

export async function deleteGalleryItem(id) {
  await api.delete(`/api/gallery/${id}`);
}

/**
 * Build FormData for gallery upload
 */
export function buildGalleryFormData({ title, category, image }) {
  const formData = new FormData();
  if (title) formData.append('title', title);
  if (category) formData.append('category', category.toLowerCase());
  if (image instanceof File) formData.append('image', image);
  return formData;
}
