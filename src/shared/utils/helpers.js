/**
 * Format menu category for display (backend stores lowercase enum, e.g. cold-drink)
 */
export function formatMenuCategory(category) {
  if (!category || category === 'All') return category || '';
  return category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Format gallery category for display (backend stores lowercase enum)
 */
export function formatGalleryCategory(category) {
  if (!category || category === 'All') return category || '';
  return category.charAt(0).toUpperCase() + category.slice(1);
}

/**
 * Format price for display
 * @param {number} price
 * @returns {string}
 */
export function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

/**
 * Validate email format
 * @param {string} email
 * @returns {boolean}
 */
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Validate contact form fields
 * @param {Object} formData
 * @returns {Object} errors object
 */
export function validateContactForm({ name, email, subject, message }) {
  const errors = {};

  if (!name.trim()) {
    errors.name = 'Name is required';
  }

  if (!email.trim()) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!subject.trim()) {
    errors.subject = 'Subject is required';
  }

  if (!message.trim()) {
    errors.message = 'Message is required';
  } else if (message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters';
  }

  return errors;
}

/**
 * Simulate async data loading
 * @param {number} delay
 * @returns {Promise<void>}
 */
export function simulateLoading(delay = 300) {
  return new Promise((resolve) => setTimeout(resolve, delay));
}
