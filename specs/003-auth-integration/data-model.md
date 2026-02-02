# Data Model: Frontend Authentication Integration

**Feature**: 003-auth-integration
**Date**: 2026-02-02

## Overview

This document defines the TypeScript types and interfaces for the frontend authentication integration. These types bridge the gap between the backend API responses and the frontend application state.

---

## Entity Diagram

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                        Frontend Auth Data Model                         │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  API Layer (src/types/api.ts)                                          │
│  ┌─────────────────────┐    ┌─────────────────────┐                    │
│  │     ApiUser         │    │    ApiResponse<T>   │                    │
│  │─────────────────────│    │─────────────────────│                    │
│  │ id: number          │    │ success: true       │                    │
│  │ email: string       │    │ data: T             │                    │
│  │ username: string    │    └─────────────────────┘                    │
│  │ first_name: string? │                                               │
│  │ last_name: string?  │    ┌─────────────────────┐                    │
│  │ timezone: string    │    │  ApiErrorResponse   │                    │
│  │ is_active: boolean  │    │─────────────────────│                    │
│  │ created_at: string  │    │ success: false      │                    │
│  │ updated_at: string  │    │ error: ApiError     │                    │
│  └─────────────────────┘    └─────────────────────┘                    │
│            │                                                            │
│            │ transform                                                  │
│            ▼                                                            │
│  Application Layer (src/types/auth.ts)                                 │
│  ┌─────────────────────┐    ┌─────────────────────┐                    │
│  │       User          │    │     AuthState       │                    │
│  │─────────────────────│    │─────────────────────│                    │
│  │ id: number          │◄───│ user: User | null   │                    │
│  │ email: string       │    │ isAuthenticated     │                    │
│  │ username: string    │    │ isLoading           │                    │
│  │ firstName: string?  │    │ isInitializing      │                    │
│  │ lastName: string?   │    │ error: string?      │                    │
│  │ timezone: string    │    └─────────────────────┘                    │
│  │ isActive: boolean   │                                               │
│  │ createdAt: Date     │    ┌─────────────────────┐                    │
│  │ updatedAt: Date     │    │    AuthTokens       │                    │
│  │ authMethod: AuthMethod│   │─────────────────────│                    │
│  └─────────────────────┘    │ accessToken: string │                    │
│                              │ refreshToken: string│                    │
│                              │ expiresAt: number   │                    │
│                              │ tokenType: 'Bearer' │                    │
│                              └─────────────────────┘                    │
│                                                                         │
│  Storage Layer (localStorage)                                          │
│  ┌─────────────────────────────────────────────────────────┐           │
│  │ stock_analyzer_refresh_token: string                     │           │
│  │ stock_analyzer_token_expiry: number                      │           │
│  └─────────────────────────────────────────────────────────┘           │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Type Definitions

### API Response Types (`src/types/api.ts`)

```typescript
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
```

---

### Auth Types (`src/types/auth.ts` - Extended)

```typescript
// ============================================
// Existing Types (keep for compatibility)
// ============================================

export type AuthMethod = 'email' | 'google' | 'apple';

// ============================================
// Extended User Type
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
  isInitializing: boolean; // True during initial token validation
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
// Form State Types (unchanged from 002-login-page)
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

export type OAuthProvider = 'google' | 'apple';

/**
 * OAuth state stored in sessionStorage for CSRF validation
 */
export interface OAuthState {
  state: string;
  provider: OAuthProvider;
  timestamp: number;
}
```

---

### Token Storage Types (`src/utils/tokenStorage.ts`)

```typescript
/**
 * LocalStorage keys for token persistence
 */
export const STORAGE_KEYS = {
  REFRESH_TOKEN: 'stock_analyzer_refresh_token',
  TOKEN_EXPIRY: 'stock_analyzer_token_expiry',
  OAUTH_STATE: 'stock_analyzer_oauth_state',
} as const;

/**
 * Token refresh threshold (5 minutes before expiry)
 */
export const TOKEN_REFRESH_THRESHOLD_MS = 5 * 60 * 1000;
```

---

## Data Transformations

### ApiUser → User

```typescript
import { ApiUser } from '../types/api';
import { User, AuthMethod } from '../types/auth';

/**
 * Transform backend user response to frontend User model
 */
export function transformUser(apiUser: ApiUser, authMethod: AuthMethod = 'email'): User {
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
```

### AuthApiResponse → AuthTokens

```typescript
import { AuthApiResponse } from '../types/api';
import { AuthTokens } from '../types/auth';

/**
 * Transform auth API response to AuthTokens
 */
export function transformTokens(response: AuthApiResponse): AuthTokens {
  return {
    accessToken: response.access_token,
    refreshToken: response.refresh_token,
    expiresAt: Date.now() + (response.expires_in * 1000),
    tokenType: response.token_type,
  };
}
```

---

## Storage Schema

### localStorage

| Key | Type | Description |
|-----|------|-------------|
| `stock_analyzer_refresh_token` | string | Encrypted refresh token for session persistence |
| `stock_analyzer_token_expiry` | number | Unix timestamp (ms) when access token expires |

### sessionStorage

| Key | Type | Description |
|-----|------|-------------|
| `stock_analyzer_oauth_state` | JSON | OAuth state for CSRF validation `{ state, provider, timestamp }` |

### Memory (AuthContext)

| Field | Type | Description |
|-------|------|-------------|
| `accessToken` | string | Current access token (never persisted) |
| `user` | User | Current authenticated user |
| `isAuthenticated` | boolean | Whether user is logged in |
| `isLoading` | boolean | Whether auth operation in progress |
| `isInitializing` | boolean | Whether initial token validation in progress |

---

## Validation Rules

### From Backend (enforced by API)

| Field | Rule | Error Code |
|-------|------|------------|
| email | Valid format, max 255 chars, unique | VALIDATION_ERROR, EMAIL_EXISTS |
| password | Min 8 chars, max 128 chars | PASSWORD_TOO_WEAK |
| confirm_password | Must match password | PASSWORD_MISMATCH |
| refresh_token | Must be valid, not expired | TOKEN_INVALID, TOKEN_EXPIRED |

### Frontend Validation (pre-API, unchanged from 002-login-page)

| Field | Rule | Error Message |
|-------|------|---------------|
| email | Valid format | "Please enter a valid email address" |
| password | Min 8 chars | "Password must be at least 8 characters" |
| confirmPassword | Matches password | "Passwords do not match" |
| agreeToTerms | Must be checked | "You must agree to the Terms of Service" |
