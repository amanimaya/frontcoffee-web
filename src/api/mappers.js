import { getApiBaseUrl } from './config';

const getBaseUrl = () => getApiBaseUrl() || import.meta.env.VITE_API_URL || '';

/**
 * Resolve image URL — handles full URLs and relative paths from the API
 */
export function getImageUrl(path) {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const base = getBaseUrl();
  if (!base) return path;
  return `${base}${path.startsWith('/') ? '' : '/'}${path}`;
}

/**
 * Extract array or object from various API response shapes
 */
export function extractData(response) {
  const payload = response?.data;
  if (payload == null) return null;
  if (Array.isArray(payload)) return payload;
  if (payload.menu) return payload.menu;
  if (payload.item) return payload.item;
  if (payload.data != null) return payload.data;
  return payload;
}

export function normalizeMenuItem(item) {
  if (!item) return null;
  return {
    id: item._id || item.id,
    name: item.name,
    description: item.description,
    price: Number(item.price),
    category: (item.category || 'coffee').toLowerCase(),
    image: getImageUrl(item.image || item.imageUrl),
    featured: Boolean(item.best ?? item.isBest ?? item.featured),
  };
}

export function normalizeMenuItems(items) {
  if (!Array.isArray(items)) return [];
  return items.map(normalizeMenuItem).filter(Boolean);
}

export function normalizeGalleryItem(item) {
  if (!item) return null;
  return {
    id: item._id || item.id,
    title: item.title || '',
    category: (item.category || 'coffee').toLowerCase(),
    image: getImageUrl(item.image || item.imageUrl),
  };
}

export function normalizeGalleryItems(items) {
  if (!Array.isArray(items)) return [];
  return items.map(normalizeGalleryItem).filter(Boolean);
}

export function normalizeContact(item) {
  if (!item) return null;
  return {
    id: item._id || item.id,
    name: item.name,
    email: item.email,
    subject: item.subject,
    message: item.message,
    createdAt: item.createdAt,
  };
}

export function normalizeContacts(items) {
  if (!Array.isArray(items)) return [];
  return items.map(normalizeContact).filter(Boolean);
}

export function normalizeCafeInfo(item) {
  if (!item) return null;

  const hours = item.hours || item.openingHours;
  let parsedHours = [];

  if (Array.isArray(hours)) {
    parsedHours = hours;
  } else if (typeof hours === 'string') {
    try {
      const parsed = JSON.parse(hours);
      parsedHours = Array.isArray(parsed) ? parsed : [];
    } catch {
      parsedHours = [{ days: 'Daily', time: hours }];
    }
  }

  const address = [item.address, item.city].filter(Boolean).join(', ');

  return {
    id: item._id || item.id,
    name: item.name || 'Brew & Bloom',
    address: address || item.address || '',
    phone: item.phone || '',
    email: item.email || '',
    story: item.story || item.description || '',
    mission: item.mission || '',
    founders: item.founders || '',
    aboutImage: getImageUrl(item.aboutImage || item.heroImage || item.image),
    hours: parsedHours.length
      ? parsedHours
      : [
          { days: 'Monday – Friday', time: item.weekdayHours || '7:00 AM – 8:00 PM' },
          { days: 'Saturday', time: item.saturdayHours || '8:00 AM – 9:00 PM' },
          { days: 'Sunday', time: item.sundayHours || '8:00 AM – 6:00 PM' },
        ],
  };
}
