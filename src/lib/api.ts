const configuredUrl = import.meta.env.VITE_API_URL || import.meta.env.API_URL || 'http://localhost:5000';
const API_URL = configuredUrl.replace(/\/$/, '');

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/**
 * Thin HTTP layer for the CourseFlow backend. All requests include the
 * session cookie and surface API error messages as typed exceptions.
 */
export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/api${path}`, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
  } catch {
    throw new ApiError('Cannot reach the server. Please check your connection and try again.', 0);
  }

  const payload = await response.json().catch(() => ({})) as Record<string, unknown>;
  if (!response.ok) {
    throw new ApiError(typeof payload.message === 'string' ? payload.message : 'Something went wrong. Please try again.', response.status);
  }
  return payload as T;
}
