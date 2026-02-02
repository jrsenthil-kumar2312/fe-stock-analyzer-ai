// ============================================
// Auth Method Types
// ============================================

export type AuthMethod = 'email' | 'google' | 'apple';

export type OAuthProvider = 'google' | 'apple';

// ============================================
// User Type (Extended for backend integration)
// ============================================

/**
 * User model for frontend application
 * Uses camelCase (transformed from API's snake_case)
 */
export interface User {
  id: number;
  email: string;
  username: string;
  firstName: string | null;
  lastName: string | null;
  timezone: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  authMethod: AuthMethod;
}

// ============================================
// Auth State Types
// ============================================

/**
 * Authentication state managed by AuthContext
 */
export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitializing: boolean;
  user: User | null;
  error: string | null;
}

/**
 * Result from auth operations (login, register, etc.)
 */
export interface AuthResult {
  success: boolean;
  error?: string;
  user?: User;
}

// ============================================
// Token Types
// ============================================

/**
 * Auth tokens stored/managed by the app
 */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: number; // Unix timestamp (ms)
  tokenType: 'Bearer';
}

// ============================================
// Form State Types
// ============================================

export interface CreateAccountFormState {
  email: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}

export interface SignInFormState {
  email: string;
  password: string;
}

export interface FormErrors {
  email?: string;
  password?: string;
  confirmPassword?: string;
  agreeToTerms?: string;
  form?: string;
}

// ============================================
// OAuth Types
// ============================================

/**
 * OAuth state stored in sessionStorage for CSRF validation
 */
export interface OAuthState {
  state: string;
  provider: OAuthProvider;
  timestamp: number;
}
