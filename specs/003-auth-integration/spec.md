# Feature Specification: Frontend Authentication Integration

**Feature Branch**: `003-auth-integration`
**Created**: 2026-02-02
**Status**: Draft
**Input**: User description: "Hook up the frontend authentication (fe-stock-analyzer-ai/002-login-page) to the backend authentication API (stock-analyzer/001-user-auth-backend)"

## Overview

This feature integrates the existing frontend authentication UI with the backend authentication API. The frontend currently uses simulated (mock) authentication that stores user data in-memory. This integration will replace the simulated auth with real API calls to the backend auth endpoints.

**Frontend Reference**: `fe-stock-analyzer-ai/specs/002-login-page`
**Backend Reference**: `stock-analyzer/specs/001-user-auth-backend`

## User Scenarios & Testing

### User Story 1 - Email Registration Integration (Priority: P1)

A new user fills out the Create Account form with email, password, confirm password, and agrees to terms. The frontend sends a registration request to the backend API, receives JWT tokens, stores them, and redirects to the chat interface.

**Why this priority**: Core functionality - users must be able to create accounts to access the app.

**Independent Test**: Fill Create Account form → Submit → Backend creates user → Tokens received → Redirected to /chat → User profile displayed

**Acceptance Scenarios**:

1. **Given** valid registration data, **When** the user submits the Create Account form, **Then** the backend API is called, tokens are stored securely, and user is redirected to /chat
2. **Given** an email that already exists in the backend, **When** registration is attempted, **Then** the error message "Email is already registered" is displayed
3. **Given** passwords that don't match (validated client-side), **When** form is submitted, **Then** the form error is shown before any API call
4. **Given** a network error occurs, **When** registration is attempted, **Then** a user-friendly error message is displayed

---

### User Story 2 - Email Login Integration (Priority: P1)

An existing user fills out the Sign In form with email and password. The frontend sends a login request to the backend API, receives JWT tokens, stores them, and redirects to the chat interface.

**Why this priority**: Core functionality - returning users must be able to sign in.

**Independent Test**: Create account (backend) → Sign Out → Fill Sign In form → Submit → Backend authenticates → Tokens received → Redirected to /chat

**Acceptance Scenarios**:

1. **Given** valid credentials, **When** the user submits the Sign In form, **Then** the backend API is called, tokens are stored, and user is redirected to /chat
2. **Given** invalid credentials, **When** login is attempted, **Then** the error message "Invalid email or password" is displayed
3. **Given** an account that is locked (too many failed attempts), **When** login is attempted, **Then** the error message "Account temporarily locked. Please try again later." is displayed
4. **Given** a network error occurs, **When** login is attempted, **Then** a user-friendly error message is displayed

---

### User Story 3 - Google OAuth Integration (Priority: P2)

A user clicks the Google sign-in button. The frontend initiates the OAuth flow by calling the backend to get the authorization URL, redirects to Google, and handles the callback to complete authentication.

**Why this priority**: Social login improves conversion but is not strictly required for MVP.

**Independent Test**: Click Google button → Redirected to Google → Authorize → Callback handled → Tokens received → Redirected to /chat

**Acceptance Scenarios**:

1. **Given** user clicks Google button, **When** OAuth initiation API is called, **Then** user is redirected to Google's authorization page
2. **Given** user authorizes with Google, **When** callback is received, **Then** tokens are stored and user is redirected to /chat
3. **Given** user cancels Google authorization, **When** callback indicates failure, **Then** user returns to auth page with error message
4. **Given** OAuth flow fails, **When** error response is received, **Then** user-friendly error message is displayed

---

### User Story 4 - Apple OAuth Integration (Priority: P2)

A user clicks the Apple sign-in button. The frontend initiates the OAuth flow by calling the backend to get the authorization URL, redirects to Apple, and handles the callback to complete authentication.

**Why this priority**: Required for iOS App Store compliance if mobile app is planned.

**Independent Test**: Click Apple button → Redirected to Apple → Authorize → Callback handled → Tokens received → Redirected to /chat

**Acceptance Scenarios**:

1. **Given** user clicks Apple button, **When** OAuth initiation API is called, **Then** user is redirected to Apple's authorization page
2. **Given** user authorizes with Apple, **When** callback is received, **Then** tokens are stored and user is redirected to /chat
3. **Given** user uses "Hide My Email", **When** account is created, **Then** relay email is stored and displayed correctly

---

### User Story 5 - Token Management & Persistence (Priority: P1)

Authenticated users remain logged in across page refreshes and browser sessions. Access tokens are automatically refreshed before expiration. Users can sign out which invalidates their session.

**Why this priority**: Core UX requirement - users should not be logged out unexpectedly.

**Independent Test**: Login → Refresh page → Still authenticated → Wait for token near-expiry → Token auto-refreshes → Sign out → Session invalidated

**Acceptance Scenarios**:

1. **Given** user is authenticated with valid tokens, **When** page is refreshed, **Then** user remains authenticated using stored tokens
2. **Given** access token is about to expire, **When** auto-refresh triggers, **Then** new tokens are obtained without user interaction
3. **Given** refresh token is expired, **When** auto-refresh fails, **Then** user is redirected to login page
4. **Given** user clicks Sign Out, **When** logout API is called, **Then** tokens are cleared and user is redirected to /auth
5. **Given** user is on protected route without valid tokens, **When** route is accessed, **Then** user is redirected to /auth

---

### User Story 6 - API Error Handling (Priority: P3)

All API errors are handled gracefully with user-friendly messages. Network failures, server errors, and validation errors are distinguished and displayed appropriately.

**Why this priority**: Polish - improves UX but not blocking for MVP.

**Independent Test**: Simulate network failure → Appropriate error shown → Simulate 500 error → Appropriate error shown → Simulate validation error → Field-specific error shown

**Acceptance Scenarios**:

1. **Given** network is unavailable, **When** any auth API is called, **Then** "Unable to connect. Please check your internet connection." is displayed
2. **Given** server returns 500 error, **When** API call fails, **Then** "Something went wrong. Please try again later." is displayed
3. **Given** server returns validation error with field details, **When** error is received, **Then** error is displayed on the specific form field
4. **Given** server returns rate limit error, **When** too many requests made, **Then** "Too many attempts. Please wait and try again." is displayed

---

### Edge Cases

- What happens if tokens exist but user data cannot be fetched? Clear tokens and redirect to login.
- What happens during OAuth if popup is blocked? Show instructions to allow popups.
- What happens if backend is temporarily down during refresh? Retry with exponential backoff, then redirect to login.
- What happens if user has multiple tabs open and signs out in one? Use storage events to sync auth state across tabs.

## Requirements

### Functional Requirements

**API Integration:**
- **FR-001**: Frontend MUST call `POST /api/v1/auth/register` for email registration
- **FR-002**: Frontend MUST call `POST /api/v1/auth/login` for email login
- **FR-003**: Frontend MUST call `POST /api/v1/auth/refresh` to refresh expired access tokens
- **FR-004**: Frontend MUST call `POST /api/v1/auth/logout` when user signs out
- **FR-005**: Frontend MUST call `GET /api/v1/auth/google` to initiate Google OAuth
- **FR-006**: Frontend MUST handle OAuth callback redirect to `/auth/callback/:provider`
- **FR-007**: Frontend MUST call `GET /api/v1/auth/apple` to initiate Apple OAuth
- **FR-008**: Frontend MUST call `GET /api/v1/auth/profile` to fetch user profile on app load

**Token Storage:**
- **FR-009**: Access tokens MUST be stored in memory (not localStorage) for security
- **FR-010**: Refresh tokens MUST be stored in localStorage for persistence across sessions
- **FR-011**: Token refresh MUST occur automatically before access token expiration
- **FR-012**: All stored tokens MUST be cleared on logout

**Authentication State:**
- **FR-013**: Auth state MUST persist across page refreshes using stored refresh token
- **FR-014**: Auth state MUST be validated on app initialization by calling profile endpoint
- **FR-015**: Auth state MUST sync across browser tabs using storage events

**Error Handling:**
- **FR-016**: Frontend MUST display backend error messages to users
- **FR-017**: Frontend MUST handle network errors gracefully with retry logic
- **FR-018**: Frontend MUST redirect to login on authentication failures (401/403)

**Authorization Header:**
- **FR-019**: All authenticated API requests MUST include `Authorization: Bearer {access_token}` header
- **FR-020**: API client MUST automatically attach auth headers to requests

### Non-Functional Requirements

**Performance:**
- **NFR-001**: Token refresh should happen proactively (e.g., 5 minutes before expiry)
- **NFR-002**: Auth state initialization should complete within 500ms on app load

**Security:**
- **NFR-003**: Access tokens should never be stored in localStorage (XSS vulnerability)
- **NFR-004**: API base URL should be configurable via environment variable
- **NFR-005**: CORS credentials should be included for cross-origin requests

### Key Entities

- **User**: Extended to include backend fields (id, username, first_name, last_name, timezone)
- **AuthTokens**: New type for access_token, refresh_token, expires_in, token_type
- **ApiError**: New type for backend error responses (code, message, details)
- **AuthState**: Extended to include tokens and loading states

## Success Criteria

### Measurable Outcomes

- **SC-001**: Users can create accounts and are immediately authenticated
- **SC-002**: Users can sign in and access protected routes
- **SC-003**: Users remain authenticated after page refresh
- **SC-004**: Token refresh works transparently without user awareness
- **SC-005**: Users can sign out and are redirected to login
- **SC-006**: Google OAuth flow works end-to-end
- **SC-007**: Apple OAuth flow works end-to-end
- **SC-008**: All backend error messages are displayed to users

## Scope

### In Scope

- Create API client for auth endpoints (`src/utils/authApi.ts`)
- Replace simulated auth with real API calls in AuthContext
- Add token storage and refresh logic
- Add OAuth callback route handling
- Update User type to match backend response
- Add AuthTokens type for token management
- Configure API base URL via environment variable
- Handle all backend error codes with user-friendly messages
- Add loading states during API calls

### Out of Scope

- Backend implementation (already done in stock-analyzer/001-user-auth-backend)
- UI changes to auth forms (already done in 002-login-page)
- Session management UI (list sessions, revoke sessions)
- Password reset flow (future feature)
- Email verification flow (future feature)
- Remember me checkbox (uses default token expiry)

## Dependencies

- **Backend API**: stock-analyzer must be deployed with auth endpoints accessible
- **Environment Variable**: `VITE_API_BASE_URL` must be configured for API calls
- **CORS**: Backend must allow requests from frontend origin

## Assumptions

- Backend auth API is deployed and accessible
- Backend returns consistent error response format as documented
- OAuth providers (Google, Apple) are configured in backend
- Frontend will use Vite's environment variable system (VITE_* prefix)
- No changes to existing form validation logic required
