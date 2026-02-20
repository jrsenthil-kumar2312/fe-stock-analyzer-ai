# Data Model: Authentication Pages

**Feature**: 002-login-page
**Date**: 2026-01-31

## Entities

### User

Represents an authenticated user in the system.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| email | string | Yes | User's email address (unique identifier) |
| authMethod | AuthMethod | Yes | How the user authenticated |
| createdAt | Date | Yes | When the account was created |

```typescript
type AuthMethod = 'email' | 'google' | 'apple';

interface User {
  email: string;
  authMethod: AuthMethod;
  createdAt: Date;
}
```

### AuthState

Application-wide authentication state.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| isAuthenticated | boolean | Yes | Whether user is currently authenticated |
| user | User \| null | Yes | Current user or null if not authenticated |
| isLoading | boolean | Yes | Whether auth operation is in progress |

```typescript
interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
}
```

### AuthContextValue

Full auth context including state and actions.

```typescript
interface AuthContextValue extends AuthState {
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (email: string, password: string) => Promise<AuthResult>;
  socialAuth: (provider: 'google' | 'apple') => Promise<AuthResult>;
  signOut: () => void;
}
```

### AuthResult

Result of an authentication attempt.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| success | boolean | Yes | Whether auth succeeded |
| error | string \| undefined | No | Error message if failed |
| user | User \| undefined | No | User object if succeeded |

```typescript
interface AuthResult {
  success: boolean;
  error?: string;
  user?: User;
}
```

## Form State Models

### CreateAccountFormState

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| email | string | Yes | Email input value |
| password | string | Yes | Password input value |
| confirmPassword | string | Yes | Confirm password input value |
| agreeToTerms | boolean | Yes | Terms checkbox state |

```typescript
interface CreateAccountFormState {
  email: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}
```

### SignInFormState

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| email | string | Yes | Email input value |
| password | string | Yes | Password input value |

```typescript
interface SignInFormState {
  email: string;
  password: string;
}
```

### FormErrors

Validation errors for form fields.

```typescript
interface CreateAccountFormErrors {
  email?: string;
  password?: string;
  confirmPassword?: string;
  agreeToTerms?: string;
  form?: string; // General form-level error
}

interface SignInFormErrors {
  email?: string;
  password?: string;
  form?: string; // General form-level error
}
```

## Validation Rules

### Email Validation
- Required: Cannot be empty
- Format: Must match email regex pattern
- Error messages:
  - Empty: "Email is required"
  - Invalid: "Please enter a valid email address"

### Password Validation
- Required: Cannot be empty
- Minimum length: 8 characters
- Error messages:
  - Empty: "Password is required"
  - Too short: "Password must be at least 8 characters"

### Confirm Password Validation
- Required: Cannot be empty
- Match: Must match password field
- Error messages:
  - Empty: "Please confirm your password"
  - Mismatch: "Passwords do not match"

### Terms Agreement Validation
- Required: Must be checked (Create Account only)
- Error message: "You must agree to the Terms of Service and Privacy Policy"

## State Transitions

### Authentication Flow

```
┌─────────────┐
│   INITIAL   │ (isAuthenticated: false, user: null, isLoading: false)
└──────┬──────┘
       │ User submits form
       ▼
┌─────────────┐
│   LOADING   │ (isAuthenticated: false, user: null, isLoading: true)
└──────┬──────┘
       │
   ┌───┴───┐
   │       │
   ▼       ▼
┌──────┐ ┌──────┐
│SUCCESS│ │FAILURE│
└──┬───┘ └──┬───┘
   │        │ (isAuthenticated: false, user: null, isLoading: false)
   │        │ + error message displayed
   │        │
   ▼        └──────► Back to INITIAL (user can retry)
┌─────────────┐
│AUTHENTICATED│ (isAuthenticated: true, user: {...}, isLoading: false)
└─────────────┘
       │ User signs out
       ▼
┌─────────────┐
│   INITIAL   │
└─────────────┘
```

### Form View Toggle

```
┌───────────────────┐         ┌─────────────────┐
│  CREATE ACCOUNT   │ ◄─────► │    SIGN IN      │
│                   │         │                 │
│ Click "Sign In"   │ ──────► │ Click "Create   │
│ link              │         │ Account" link   │ ◄────
└───────────────────┘         └─────────────────┘
```

## Simulated Authentication Storage

For the simulated auth (no real backend), store registered users in memory:

```typescript
// In-memory "database" for simulated auth
const registeredUsers: Map<string, { password: string; authMethod: AuthMethod }> = new Map();
```

**Note**: This is lost on page refresh, which is acceptable per spec (no session persistence).
