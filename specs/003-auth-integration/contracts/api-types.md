# API Contract Types: Frontend Authentication Integration

**Feature**: 003-auth-integration
**Date**: 2026-02-02
**Backend Reference**: stock-analyzer/specs/001-user-auth-backend/contracts/auth-api.md

## Overview

This document defines the TypeScript types for frontend API integration with the backend authentication service.

---

## Base Response Types

```typescript
// Generic success response wrapper
interface ApiResponse<T> {
  success: true;
  data: T;
}

// Error response from backend
interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: {
      field?: string;
      constraint?: string;
      locked_until?: string;
    };
  };
}

// Union type for all API responses
type ApiResult<T> = ApiResponse<T> | ApiErrorResponse;
```

---

## User Types

```typescript
// User as returned from backend API
interface ApiUser {
  id: number;
  email: string;
  username: string;
  first_name: string | null;
  last_name: string | null;
  timezone: string;
  is_active: boolean;
  created_at: string; // ISO 8601 timestamp
  updated_at: string; // ISO 8601 timestamp
}

// Frontend User model (transformed from ApiUser)
interface User {
  id: number;
  email: string;
  username: string;
  firstName: string | null;
  lastName: string | null;
  timezone: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  authMethod: 'email' | 'google' | 'apple';
}
```

---

## Authentication Request Types

```typescript
// POST /api/v1/auth/register
interface RegisterRequest {
  email: string;
  password: string;
  confirm_password: string;
  first_name?: string;
  last_name?: string;
  timezone?: string;
}

// POST /api/v1/auth/login
interface LoginRequest {
  email: string;
  password: string;
}

// POST /api/v1/auth/refresh
interface TokenRefreshRequest {
  refresh_token: string;
}
```

---

## Authentication Response Types

```typescript
// Response from login, register, and OAuth callbacks
interface AuthResponse {
  user: ApiUser;
  access_token: string;
  token_type: 'Bearer';
  expires_in: number; // Seconds until access token expiration
  refresh_token: string;
}

// Extended response for OAuth (includes is_new_user flag)
interface OAuthAuthResponse extends AuthResponse {
  is_new_user: boolean;
}

// Response from token refresh
interface TokenRefreshResponse {
  access_token: string;
  token_type: 'Bearer';
  expires_in: number;
  refresh_token: string;
}
```

---

## OAuth Types

```typescript
// Response from GET /api/v1/auth/google or /apple
interface OAuthInitResponse {
  authorize_url: string;
  state: string;
}

// OAuth provider types
type OAuthProvider = 'google' | 'apple';
```

---

## Session Types

```typescript
// Session as returned from backend
interface ApiSession {
  id: number;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
  last_used_at: string;
  expires_at: string;
  is_current: boolean;
}

// GET /api/v1/auth/sessions response
interface SessionsResponse {
  sessions: ApiSession[];
  total: number;
}
```

---

## Error Codes

```typescript
// All possible auth error codes from backend
type AuthErrorCode =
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

// Error code to user-friendly message mapping
const ERROR_MESSAGES: Record<AuthErrorCode, string> = {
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
```

---

## Frontend Token Storage

```typescript
// Token data stored in memory/localStorage
interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: number; // Unix timestamp (ms) when access token expires
  tokenType: 'Bearer';
}

// Keys for localStorage
const STORAGE_KEYS = {
  REFRESH_TOKEN: 'stock_analyzer_refresh_token',
  TOKEN_EXPIRY: 'stock_analyzer_token_expiry',
} as const;
```

---

## Auth State Types

```typescript
// Extended auth state for frontend
interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  isInitializing: boolean; // True during initial token validation
  user: User | null;
  error: string | null;
}

// Auth context value
interface AuthContextValue extends AuthState {
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (email: string, password: string, confirmPassword: string) => Promise<AuthResult>;
  socialAuth: (provider: OAuthProvider) => Promise<void>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

// Result from auth operations
interface AuthResult {
  success: boolean;
  error?: string;
  user?: User;
}
```

---

## API Client Configuration

```typescript
// API client configuration
interface ApiConfig {
  baseUrl: string; // From VITE_API_BASE_URL
  timeout: number; // Request timeout in ms
  withCredentials: boolean; // Include cookies for CORS
}

// Default configuration
const DEFAULT_API_CONFIG: ApiConfig = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  timeout: 30000,
  withCredentials: true,
};
```

---

## Utility Types

```typescript
// Transform API user to frontend user
function transformUser(apiUser: ApiUser, authMethod: AuthMethod = 'email'): User {
  return {
    id: apiUser.id,
    email: apiUser.email,
    username: apiUser.username,
    firstName: apiUser.first_name,
    lastName: apiUser.last_name,
    timezone: apiUser.timezone,
    isActive: apiUser.is_active,
    createdAt: new Date(apiUser.created_at),
    updatedAt: new Date(apiUser.updated_at),
    authMethod,
  };
}

// Check if response is an error
function isApiError(response: ApiResult<unknown>): response is ApiErrorResponse {
  return !response.success;
}

// Extract user-friendly error message
function getErrorMessage(error: ApiErrorResponse): string {
  const code = error.error.code as AuthErrorCode;
  return ERROR_MESSAGES[code] || error.error.message || 'An unexpected error occurred.';
}
```
