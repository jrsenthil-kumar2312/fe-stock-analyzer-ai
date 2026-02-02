# Implementation Plan: Frontend Authentication Integration

**Branch**: `003-auth-integration` | **Date**: 2026-02-02 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/003-auth-integration/spec.md`
**Backend Reference**: `stock-analyzer/specs/001-user-auth-backend/contracts/auth-api.md`

## Summary

Replace the simulated authentication in the frontend with real API calls to the backend authentication service. This involves creating an API client, updating the AuthContext to use real endpoints for login/register/logout, implementing JWT token storage with automatic refresh, handling OAuth redirect flows for Google/Apple, and providing comprehensive error handling for all API responses.

## Technical Context

**Language/Version**: TypeScript 5.x with React 18.x
**Primary Dependencies**: React, React Router, Vite (environment variables)
**Storage**: Access tokens in memory, refresh tokens in localStorage
**Testing**: Manual integration testing (backend required)
**Target Platform**: Modern web browsers (latest 2 versions of Chrome, Firefox, Safari, Edge)
**Project Type**: Web frontend (single-page application)
**Performance Goals**: Token refresh within 500ms, auth state initialization within 500ms on app load
**Constraints**: Backend API must be accessible, CORS must be configured
**Scale/Scope**: Single-user sessions, multi-tab sync via storage events

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| Component-based architecture | PASS | API client is a utility, AuthContext remains provider |
| Simplicity | PASS | No new npm dependencies, uses native fetch API |
| Security | PASS | Access tokens in memory, refresh in localStorage, HTTPS assumed |
| Consistency | PASS | Extends existing auth types and context pattern |
| Separation of concerns | PASS | API layer separate from UI components |

**Gate Result**: PASS - No violations requiring justification.

## Project Structure

### Documentation (this feature)

```text
specs/003-auth-integration/
├── spec.md              # Feature specification
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (API contracts)
│   └── api-types.md     # TypeScript types for API integration
├── checklists/
│   └── requirements.md  # Requirements checklist
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── Auth/
│   │   ├── AuthContainer.tsx       # (existing - no changes)
│   │   ├── CreateAccountForm.tsx   # (existing - minor updates for API errors)
│   │   ├── SignInForm.tsx          # (existing - minor updates for API errors)
│   │   ├── SocialLoginButtons.tsx  # (modify - trigger OAuth redirect)
│   │   └── ...                     # Other auth components unchanged
│   ├── Layout/                     # (existing - no changes)
│   └── Chat/                       # (existing - no changes)
├── context/
│   └── AuthContext.tsx             # (modify - replace simulated auth with API calls)
├── hooks/
│   └── useAuth.ts                  # (existing - re-exports from context)
├── pages/
│   ├── AuthPage.tsx                # (existing - no changes)
│   ├── ChatPage.tsx                # (existing - no changes)
│   └── OAuthCallbackPage.tsx       # (new - handles OAuth redirects)
├── types/
│   ├── auth.ts                     # (modify - extend User type, add API types)
│   └── api.ts                      # (new - API response types)
├── utils/
│   ├── api.ts                      # (new - base API client with auth headers)
│   ├── authApi.ts                  # (new - auth-specific API functions)
│   ├── tokenStorage.ts             # (new - token persistence utilities)
│   ├── authValidation.ts           # (existing - no changes)
│   └── simulatedAuth.ts            # (keep for fallback/dev mode)
├── App.tsx                         # (modify - add OAuth callback route)
└── main.tsx                        # (no changes)

# Root level
.env.example                        # (new - environment variable template)
.env                                # (local - API base URL configuration)
```

**Structure Decision**: Extends existing frontend structure from 002-login-page. New utilities for API communication added to `utils/`. New page component for OAuth callback. No new npm dependencies required - using native fetch API.

## API Integration Architecture

### Token Flow

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                            Token Flow Diagram                           │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Login/Register Success                                                 │
│        │                                                                │
│        ▼                                                                │
│  ┌──────────────────┐                                                   │
│  │ Receive tokens:  │                                                   │
│  │ - access_token   │──────► Store in memory (AuthContext)             │
│  │ - refresh_token  │──────► Store in localStorage                      │
│  │ - expires_in     │──────► Calculate expiry timestamp                 │
│  └──────────────────┘                                                   │
│                                                                         │
│  Page Refresh                                                           │
│        │                                                                │
│        ▼                                                                │
│  ┌──────────────────┐      ┌─────────────────┐                         │
│  │ Check localStorage│──────│ refresh_token?  │                         │
│  └──────────────────┘      └────────┬────────┘                         │
│                                     │                                   │
│                            ┌────────▼────────┐                         │
│                            │ Call /refresh   │                         │
│                            └────────┬────────┘                         │
│                                     │                                   │
│                  ┌──────────────────┴──────────────────┐               │
│                  │                                      │               │
│            Success                                 Failure              │
│                  │                                      │               │
│                  ▼                                      ▼               │
│         Store new tokens                      Clear tokens              │
│         Load user profile                     Redirect to /auth         │
│                                                                         │
│  Token Near Expiry (5 min before)                                      │
│        │                                                                │
│        ▼                                                                │
│  ┌──────────────────┐                                                   │
│  │ Auto-refresh     │──────► New access_token (transparent to user)    │
│  └──────────────────┘                                                   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### OAuth Flow

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                           OAuth Flow Diagram                            │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  User clicks Google/Apple button                                        │
│        │                                                                │
│        ▼                                                                │
│  ┌──────────────────┐                                                   │
│  │ GET /auth/google │──────► Backend returns { authorize_url, state }  │
│  └──────────────────┘                                                   │
│        │                                                                │
│        ▼                                                                │
│  ┌──────────────────┐                                                   │
│  │ Store state in   │                                                   │
│  │ sessionStorage   │                                                   │
│  └──────────────────┘                                                   │
│        │                                                                │
│        ▼                                                                │
│  ┌──────────────────┐                                                   │
│  │ Redirect to      │──────► User authenticates with provider          │
│  │ authorize_url    │                                                   │
│  └──────────────────┘                                                   │
│        │                                                                │
│        ▼                                                                │
│  ┌──────────────────┐                                                   │
│  │ Provider redirects│──────► /auth/callback/google?code=...&state=... │
│  │ back to frontend │                                                   │
│  └──────────────────┘                                                   │
│        │                                                                │
│        ▼                                                                │
│  ┌──────────────────┐                                                   │
│  │ OAuthCallbackPage│                                                   │
│  │ validates state  │                                                   │
│  └──────────────────┘                                                   │
│        │                                                                │
│        ▼                                                                │
│  ┌──────────────────┐                                                   │
│  │ Backend exchanges│──────► Returns { user, access_token, ... }       │
│  │ code for tokens  │                                                   │
│  └──────────────────┘                                                   │
│        │                                                                │
│        ▼                                                                │
│  ┌──────────────────┐                                                   │
│  │ Store tokens,    │──────► Redirect to /chat                         │
│  │ update auth state│                                                   │
│  └──────────────────┘                                                   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### API Client Architecture

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                         API Client Architecture                         │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  src/utils/api.ts (Base Client)                                        │
│  ┌───────────────────────────────────────────────────────────────┐     │
│  │ - apiClient(endpoint, options)                                 │     │
│  │ - Adds Authorization header if access token available         │     │
│  │ - Handles 401 responses: attempts token refresh               │     │
│  │ - Parses JSON responses                                        │     │
│  │ - Transforms errors to user-friendly messages                  │     │
│  └───────────────────────────────────────────────────────────────┘     │
│                              │                                          │
│                              ▼                                          │
│  src/utils/authApi.ts (Auth-specific)                                  │
│  ┌───────────────────────────────────────────────────────────────┐     │
│  │ - register(email, password, confirmPassword)                   │     │
│  │ - login(email, password)                                       │     │
│  │ - logout()                                                     │     │
│  │ - refreshToken(refreshToken)                                   │     │
│  │ - getProfile()                                                 │     │
│  │ - initiateOAuth(provider)                                      │     │
│  │ - handleOAuthCallback(provider, code, state)                   │     │
│  └───────────────────────────────────────────────────────────────┘     │
│                              │                                          │
│                              ▼                                          │
│  src/utils/tokenStorage.ts (Persistence)                               │
│  ┌───────────────────────────────────────────────────────────────┐     │
│  │ - getRefreshToken()                                            │     │
│  │ - setRefreshToken(token)                                       │     │
│  │ - clearTokens()                                                │     │
│  │ - getTokenExpiry()                                             │     │
│  │ - setTokenExpiry(expiry)                                       │     │
│  │ - isTokenExpiringSoon(thresholdMs)                             │     │
│  └───────────────────────────────────────────────────────────────┘     │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

## Error Handling Strategy

| Backend Error Code | HTTP Status | Frontend Display |
|--------------------|-------------|------------------|
| VALIDATION_ERROR | 400 | Field-specific error message |
| INVALID_CREDENTIALS | 401 | "Invalid email or password" |
| TOKEN_INVALID | 401 | Redirect to /auth |
| TOKEN_EXPIRED | 401 | Attempt refresh, then redirect to /auth |
| ACCOUNT_LOCKED | 403 | "Account temporarily locked. Please try again later." |
| ACCOUNT_INACTIVE | 403 | "Your account is inactive. Please contact support." |
| EMAIL_EXISTS | 409 | "An account with this email already exists." |
| OAUTH_FAILED | 400 | "Social login failed. Please try again." |
| INTERNAL_ERROR | 500 | "Something went wrong. Please try again later." |
| Network Error | - | "Unable to connect. Please check your internet connection." |

## Environment Configuration

```bash
# .env.example
VITE_API_BASE_URL=http://localhost:8080

# Production
VITE_API_BASE_URL=https://api.stockanalyzer.example.com
```

## Complexity Tracking

> No complexity violations. Design follows minimal approach.

| Aspect | Decision | Rationale |
|--------|----------|-----------|
| HTTP Client | Native fetch | No axios dependency needed, modern browsers support fetch |
| Token Storage | localStorage + memory | Industry standard, refresh in localStorage for persistence |
| Token Refresh | Proactive (5 min before) | Better UX than waiting for 401 |
| OAuth Flow | Full redirect | Simpler than popup, works on mobile |
| State Sync | Storage events | Native browser API, no external library |

## Files Summary

### New Files (5)

| File | Purpose |
|------|---------|
| `src/utils/api.ts` | Base API client with auth headers and error handling |
| `src/utils/authApi.ts` | Auth endpoint functions (login, register, etc.) |
| `src/utils/tokenStorage.ts` | Token persistence utilities |
| `src/types/api.ts` | API response TypeScript types |
| `src/pages/OAuthCallbackPage.tsx` | Handles OAuth provider redirects |

### Modified Files (5)

| File | Changes |
|------|---------|
| `src/types/auth.ts` | Extend User type with backend fields |
| `src/context/AuthContext.tsx` | Replace simulated auth with API calls |
| `src/components/Auth/SocialLoginButtons.tsx` | Trigger OAuth redirect flow |
| `src/App.tsx` | Add OAuth callback route |
| `.env.example` | Add API base URL template |

### Unchanged Files

- All other auth components (FormInput, SubmitButton, etc.)
- Auth validation utilities
- Layout components
- Chat components
- Existing pages (AuthPage, ChatPage)
