# Research: Frontend Authentication Integration

**Feature**: 003-auth-integration
**Date**: 2026-02-02

## Research Areas

### 1. HTTP Client Choice

**Decision**: Use native `fetch` API

**Rationale**:
- No additional npm dependencies needed
- Modern browsers all support fetch
- Project already uses no HTTP client (simulated auth used setTimeout)
- fetch API is sufficient for JSON REST endpoints
- TypeScript types work well with fetch

**Alternatives Considered**:
- **axios**: Popular but adds 13KB+ to bundle, overkill for simple REST calls
- **ky**: Smaller alternative but still an extra dependency
- **ofetch**: Modern wrapper, but fetch is sufficient for our needs

### 2. Token Storage Strategy

**Decision**: Access token in memory, refresh token in localStorage

**Rationale**:
- **Access token in memory**: More secure against XSS attacks. If attacker injects script, they can't steal the token from localStorage. Token is lost on page refresh but can be re-obtained via refresh token.
- **Refresh token in localStorage**: Enables persistence across page refreshes and browser sessions. Refresh tokens are longer-lived and less valuable to attackers (can only be exchanged for new tokens at the auth endpoint).
- **Alternative (httpOnly cookies)**: Would require backend changes to set cookies instead of returning tokens in JSON. Better for SSR apps, but our SPA pattern works well with the chosen approach.

**Alternatives Considered**:
- **Both tokens in localStorage**: Common but less secure - XSS can steal both tokens
- **Both tokens in memory**: Secure but terrible UX - users logged out on every refresh
- **httpOnly cookies**: Most secure but requires backend coordination, doesn't work well with multi-backend setups

### 3. Token Refresh Strategy

**Decision**: Proactive refresh 5 minutes before expiry

**Rationale**:
- Access tokens expire in 1 hour (3600 seconds)
- Refreshing 5 minutes before expiry prevents edge cases where token expires mid-request
- Better UX than waiting for 401 response and retrying
- Timer-based approach using `setTimeout` is simple and reliable

**Implementation**:
```typescript
// On receiving tokens
const expiresAt = Date.now() + (expiresIn * 1000);
const refreshIn = (expiresIn - 300) * 1000; // 5 minutes before expiry
setTimeout(refreshAccessToken, refreshIn);
```

**Alternatives Considered**:
- **Reactive (on 401)**: Simpler but worse UX - user sees brief loading state on retry
- **Interceptor pattern**: More complex, typically used with axios
- **Refresh on every request**: Wasteful, increases server load

### 4. OAuth Redirect Flow

**Decision**: Full page redirect (not popup)

**Rationale**:
- Works reliably on all devices including mobile
- No popup blocker issues
- Simpler implementation - no window.open/postMessage complexity
- Backend already returns redirect URLs designed for this flow

**Implementation**:
1. Call backend OAuth initiation endpoint (`GET /api/v1/auth/google`)
2. Store state parameter in sessionStorage for CSRF validation
3. Redirect browser to `authorize_url` from response
4. Provider redirects back to `/auth/callback/:provider`
5. OAuthCallbackPage extracts code and state from URL
6. Validates state matches sessionStorage
7. Backend exchanges code for tokens
8. Store tokens and redirect to /chat

**Alternatives Considered**:
- **Popup flow**: Common but blocked by browsers, doesn't work on mobile
- **Implicit flow**: Deprecated for SPAs, less secure
- **PKCE with client-side exchange**: More complex, our backend handles exchange

### 5. Multi-Tab Auth State Sync

**Decision**: Use localStorage storage events

**Rationale**:
- Native browser API, no library needed
- When one tab logs out and clears localStorage, other tabs receive storage event
- Simple to implement with `window.addEventListener('storage', handler)`

**Implementation**:
```typescript
useEffect(() => {
  const handleStorageChange = (e: StorageEvent) => {
    if (e.key === 'stock_analyzer_refresh_token' && e.newValue === null) {
      // Another tab logged out
      setAuth({ isAuthenticated: false, user: null });
    }
  };
  window.addEventListener('storage', handleStorageChange);
  return () => window.removeEventListener('storage', handleStorageChange);
}, []);
```

### 6. Error Handling Pattern

**Decision**: Centralized error transformation in API client

**Rationale**:
- Backend returns consistent error format: `{ success: false, error: { code, message } }`
- Single place to transform error codes to user-friendly messages
- Components receive clean error strings, not raw API responses

**Error Code Mapping**:
```typescript
const ERROR_MESSAGES: Record<string, string> = {
  VALIDATION_ERROR: 'Please check your input and try again.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  TOKEN_EXPIRED: 'Your session has expired. Please sign in again.',
  ACCOUNT_LOCKED: 'Account temporarily locked. Please try again later.',
  EMAIL_EXISTS: 'An account with this email already exists.',
  OAUTH_FAILED: 'Social login failed. Please try again.',
  INTERNAL_ERROR: 'Something went wrong. Please try again later.',
};
```

### 7. Environment Variable Configuration

**Decision**: Use Vite's built-in environment variable system

**Rationale**:
- Vite already configured in project
- `import.meta.env.VITE_*` pattern is standard
- No additional configuration needed
- Build-time replacement works well for SPAs

**Implementation**:
```typescript
// src/utils/api.ts
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
```

### 8. Development Fallback

**Decision**: Keep simulatedAuth.ts for offline development

**Rationale**:
- Backend may not always be available during frontend development
- Can toggle between real and simulated auth via environment variable
- Useful for UI testing without full backend setup

**Implementation**:
```typescript
// In AuthContext
const useSimulatedAuth = import.meta.env.VITE_USE_SIMULATED_AUTH === 'true';

const signIn = async (email: string, password: string) => {
  if (useSimulatedAuth) {
    return simulateSignIn(email, password);
  }
  return authApi.login(email, password);
};
```

## Dependencies

### No New Dependencies Required

The implementation uses:
- Native `fetch` API for HTTP requests
- Native `localStorage` for token persistence
- Native `sessionStorage` for OAuth state
- Native Storage events for multi-tab sync
- Vite's built-in environment variables

### Backend Requirements

- Backend must be deployed and accessible
- CORS must allow frontend origin
- OAuth providers must be configured with correct redirect URIs

## Security Considerations

1. **Access Token Security**: Stored only in memory, not accessible to XSS
2. **Refresh Token Security**: In localStorage, but only usable to get new tokens
3. **CSRF Protection**: OAuth state parameter validates callback authenticity
4. **HTTPS**: Assumed in production, tokens never sent over HTTP
5. **Token Expiry**: Access tokens short-lived (1 hour), refresh tokens 7 days

## Performance Considerations

1. **Initial Load**: Check localStorage for refresh token, call /refresh if exists
2. **Token Refresh**: Proactive refresh prevents request delays
3. **API Client**: Singleton pattern, reuse connections where possible
4. **Error Handling**: Fast failure, no unnecessary retries for auth errors
