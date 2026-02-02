// ============================================
// Base Response Types
// ============================================

/**
 * Successful API response wrapper
 */
export interface ApiResponse<T> {
  success: true;
  data: T;
}

/**
 * Error details from backend
 */
export interface ApiError {
  code: string;
  message: string;
  details?: {
    field?: string;
    constraint?: string;
    locked_until?: string;
  };
}

/**
 * Error API response wrapper
 */
export interface ApiErrorResponse {
  success: false;
  error: ApiError;
}

/**
 * Union type for all API responses
 */
export type ApiResult<T> = ApiResponse<T> | ApiErrorResponse;

// ============================================
// User Types (from backend)
// ============================================

/**
 * User as returned by backend API (snake_case)
 */
export interface ApiUser {
  id: number;
  email: string;
  username: string;
  first_name: string | null;
  last_name: string | null;
  timezone: string;
  is_active: boolean;
  created_at: string; // ISO 8601
  updated_at: string; // ISO 8601
}

// ============================================
// Auth Response Types
// ============================================

/**
 * Response from login, register endpoints
 */
export interface AuthApiResponse {
  user: ApiUser;
  access_token: string;
  token_type: 'Bearer';
  expires_in: number; // seconds
  refresh_token: string;
}

/**
 * Response from OAuth callback (includes is_new_user)
 */
export interface OAuthApiResponse extends AuthApiResponse {
  is_new_user: boolean;
}

/**
 * Response from token refresh endpoint
 */
export interface TokenRefreshApiResponse {
  access_token: string;
  token_type: 'Bearer';
  expires_in: number;
  refresh_token: string;
}

/**
 * Response from OAuth initiation endpoint
 */
export interface OAuthInitApiResponse {
  authorize_url: string;
  state: string;
}

/**
 * Response from profile endpoint
 */
export interface ProfileApiResponse {
  user: ApiUser;
  oauth_providers: string[];
}

// ============================================
// Request Types
// ============================================

/**
 * Registration request payload
 */
export interface RegisterApiRequest {
  email: string;
  password: string;
  confirm_password: string;
  first_name?: string;
  last_name?: string;
  timezone?: string;
}

/**
 * Login request payload
 */
export interface LoginApiRequest {
  email: string;
  password: string;
}

/**
 * Token refresh request payload
 */
export interface TokenRefreshApiRequest {
  refresh_token: string;
}

// ============================================
// Error Codes
// ============================================

export type AuthErrorCode =
  | 'VALIDATION_ERROR'
  | 'INVALID_CREDENTIALS'
  | 'TOKEN_INVALID'
  | 'TOKEN_EXPIRED'
  | 'ACCOUNT_LOCKED'
  | 'ACCOUNT_INACTIVE'
  | 'SESSION_NOT_FOUND'
  | 'EMAIL_EXISTS'
  | 'OAUTH_FAILED'
  | 'PASSWORD_MISMATCH'
  | 'PASSWORD_TOO_WEAK'
  | 'INTERNAL_ERROR';

/**
 * Map error codes to user-friendly messages
 */
export const ERROR_MESSAGES: Record<AuthErrorCode, string> = {
  VALIDATION_ERROR: 'Please check your input and try again.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  TOKEN_INVALID: 'Your session is invalid. Please sign in again.',
  TOKEN_EXPIRED: 'Your session has expired. Please sign in again.',
  ACCOUNT_LOCKED: 'Account temporarily locked. Please try again later.',
  ACCOUNT_INACTIVE: 'Your account is inactive. Please contact support.',
  SESSION_NOT_FOUND: 'Session not found.',
  EMAIL_EXISTS: 'An account with this email already exists.',
  OAUTH_FAILED: 'Social login failed. Please try again.',
  PASSWORD_MISMATCH: 'Passwords do not match.',
  PASSWORD_TOO_WEAK: 'Password must be at least 8 characters.',
  INTERNAL_ERROR: 'Something went wrong. Please try again later.',
};

// ============================================
// Type Guards
// ============================================

/**
 * Check if API result is an error response
 */
export function isApiError(result: ApiResult<unknown>): result is ApiErrorResponse {
  return !result.success;
}

/**
 * Get user-friendly error message from API error
 */
export function getErrorMessage(error: ApiErrorResponse): string {
  const code = error.error.code as AuthErrorCode;
  return ERROR_MESSAGES[code] || error.error.message || 'An unexpected error occurred.';
}
