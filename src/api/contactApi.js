import api from './axios';
import { extractData, normalizeContact, normalizeContacts } from './mappers';

export async function createContact(data) {
  const response = await api.post('/api/contact', data);
  return normalizeContact(extractData(response));
}

export async function getContacts() {
  const response = await api.get('/api/contact');
  return normalizeContacts(extractData(response));
}

export async function getContactById(id) {
  const response = await api.get(`/api/contact/${id}`);
  return normalizeContact(extractData(response));
}

export async function deleteContact(id) {
  await api.delete(`/api/contact/${id}`);
}
