import { ApiResult, ApiErrorResponse, getErrorMessage, ERROR_MESSAGES } from '../types/api';

/**
 * API base URL from environment variable
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

/**
 * Access token stored in memory (not localStorage for security)
 */
let accessToken: string | null = null;

/**
 * Set the access token (called after login/register/refresh)
 */
export function setAccessToken(token: string | null): void {
  accessToken = token;
}

/**
 * Get the current access token
 */
export function getAccessToken(): string | null {
  return accessToken;
}

/**
 * Network error message
 */
const NETWORK_ERROR_MESSAGE = 'Unable to connect. Please check your internet connection.';

/**
 * Rate limit error message
 */
const RATE_LIMIT_ERROR_MESSAGE = 'Too many attempts. Please wait and try again.';

/**
 * Base API client with authentication header injection and error handling
 */
export async function apiClient<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResult<T>> {
  const url = `${API_BASE_URL}${endpoint}`;

  // Prepare headers
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  // Add authorization header if access token is available
  if (accessToken) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${accessToken}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
      credentials: 'include', // Include cookies for CORS
    });

    // Handle rate limiting
    if (response.status === 429) {
      return {
        success: false,
        error: {
          code: 'RATE_LIMITED',
          message: RATE_LIMIT_ERROR_MESSAGE,
        },
      };
    }

    // Handle server errors
    if (response.status >= 500) {
      return {
        success: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: ERROR_MESSAGES.INTERNAL_ERROR,
        },
      };
    }

    // Parse JSON response
    const data = await response.json();

    return data as ApiResult<T>;
  } catch (error) {
    // Handle network errors (fetch failed)
    if (error instanceof TypeError && error.message.includes('fetch')) {
      return {
        success: false,
        error: {
          code: 'NETWORK_ERROR',
          message: NETWORK_ERROR_MESSAGE,
        },
      };
    }

    // Handle other errors
    return {
      success: false,
      error: {
        code: 'NETWORK_ERROR',
        message: NETWORK_ERROR_MESSAGE,
      },
    };
  }
}

/**
 * Helper to extract error message from API result
 */
export function extractErrorMessage(result: ApiErrorResponse): string {
  return getErrorMessage(result);
}
