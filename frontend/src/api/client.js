export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';

const formatField = (field) => {
  const label = field.replace(/[_-]+/g, ' ').trim();
  return label.charAt(0).toUpperCase() + label.slice(1);
};

const extractErrorMessage = (data, fallback) => {
  if (!data) return fallback;
  if (typeof data === 'string') return data;

  for (const key of ['message', 'detail', 'error']) {
    if (typeof data[key] === 'string' && data[key].trim()) {
      return data[key];
    }
  }

  if (Array.isArray(data.errors) && data.errors.length) {
    const first = data.errors[0];
    if (typeof first === 'string') return first;
    if (typeof first?.message === 'string') return first.message;
  }

  const groups = [data.errors, data];
  for (const group of groups) {
    if (!group || typeof group !== 'object') continue;
    for (const [field, value] of Object.entries(group)) {
      if (Array.isArray(value) && value.length) {
        return `${formatField(field)}: ${value[0]}`;
      }
      if (typeof value === 'string' && value.trim()) {
        return `${formatField(field)}: ${value}`;
      }
    }
  }

  return fallback;
};

export async function apiRequest(path, options = {}) {
  const { headers, body, ...rest } = options;

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...rest,
      body,
      headers: {
        Accept: 'application/json',
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
    });
  } catch {
    throw new Error(
      'Could not connect to the server. Please check your connection and try again.',
    );
  }

  const contentType = response.headers.get('content-type') || '';
  let data = null;

  if (contentType.includes('application/json')) {
    data = await response.json().catch(() => null);
  } else {
    const text = await response.text().catch(() => '');
    data = text || null;
  }

  if (!response.ok) {
    const fallback =
      response.status >= 500
        ? 'Something went wrong on our side. Please try again.'
        : 'Request failed. Please check your details and try again.';
    const error = new Error(extractErrorMessage(data, fallback));
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}
