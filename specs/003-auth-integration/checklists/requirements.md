# Requirements Checklist: Frontend Authentication Integration

**Feature**: 003-auth-integration
**Date**: 2026-02-02

## Instructions

Mark requirements as you work through them:
- `[ ]` Not started
- `[~]` In progress
- `[x]` Completed
- `[!]` Blocked or needs attention

---

## Functional Requirements

### API Integration

- [ ] **FR-001**: Frontend MUST call `POST /api/v1/auth/register` for email registration
- [ ] **FR-002**: Frontend MUST call `POST /api/v1/auth/login` for email login
- [ ] **FR-003**: Frontend MUST call `POST /api/v1/auth/refresh` to refresh expired access tokens
- [ ] **FR-004**: Frontend MUST call `POST /api/v1/auth/logout` when user signs out
- [ ] **FR-005**: Frontend MUST call `GET /api/v1/auth/google` to initiate Google OAuth
- [ ] **FR-006**: Frontend MUST handle OAuth callback redirect to `/auth/callback/:provider`
- [ ] **FR-007**: Frontend MUST call `GET /api/v1/auth/apple` to initiate Apple OAuth
- [ ] **FR-008**: Frontend MUST call `GET /api/v1/auth/profile` to fetch user profile on app load

### Token Storage

- [ ] **FR-009**: Access tokens MUST be stored in memory (not localStorage) for security
- [ ] **FR-010**: Refresh tokens MUST be stored in localStorage for persistence across sessions
- [ ] **FR-011**: Token refresh MUST occur automatically before access token expiration
- [ ] **FR-012**: All stored tokens MUST be cleared on logout

### Authentication State

- [ ] **FR-013**: Auth state MUST persist across page refreshes using stored refresh token
- [ ] **FR-014**: Auth state MUST be validated on app initialization by calling profile endpoint
- [ ] **FR-015**: Auth state MUST sync across browser tabs using storage events

### Error Handling

- [ ] **FR-016**: Frontend MUST display backend error messages to users
- [ ] **FR-017**: Frontend MUST handle network errors gracefully with retry logic
- [ ] **FR-018**: Frontend MUST redirect to login on authentication failures (401/403)

### Authorization Header

- [ ] **FR-019**: All authenticated API requests MUST include `Authorization: Bearer {access_token}` header
- [ ] **FR-020**: API client MUST automatically attach auth headers to requests

---

## Non-Functional Requirements

### Performance

- [ ] **NFR-001**: Token refresh should happen proactively (e.g., 5 minutes before expiry)
- [ ] **NFR-002**: Auth state initialization should complete within 500ms on app load

### Security

- [ ] **NFR-003**: Access tokens should never be stored in localStorage (XSS vulnerability)
- [ ] **NFR-004**: API base URL should be configurable via environment variable
- [ ] **NFR-005**: CORS credentials should be included for cross-origin requests

---

## User Stories Verification

### US1: Email Registration Integration (P1)

- [ ] Valid registration creates account and returns tokens
- [ ] Duplicate email shows "Email is already registered" error
- [ ] Network error shows user-friendly message

### US2: Email Login Integration (P1)

- [ ] Valid credentials authenticate and return tokens
- [ ] Invalid credentials show "Invalid email or password" error
- [ ] Locked account shows appropriate error message
- [ ] Network error shows user-friendly message

### US3: Google OAuth Integration (P2)

- [ ] Clicking Google button initiates OAuth flow
- [ ] Successful authorization returns tokens
- [ ] Cancelled authorization shows error message

### US4: Apple OAuth Integration (P2)

- [ ] Clicking Apple button initiates OAuth flow
- [ ] Successful authorization returns tokens
- [ ] "Hide My Email" works correctly

### US5: Token Management & Persistence (P1)

- [ ] Page refresh maintains authentication
- [ ] Access token auto-refreshes before expiry
- [ ] Expired refresh token redirects to login
- [ ] Sign out clears tokens and redirects to /auth

### US6: API Error Handling (P3)

- [ ] Network unavailable shows connection error
- [ ] Server 500 error shows generic error message
- [ ] Validation errors display on correct fields
- [ ] Rate limit error shows appropriate message

---

## Files to Create/Modify

### New Files

- [ ] `src/utils/api.ts` - Base API client with auth headers
- [ ] `src/utils/authApi.ts` - Auth-specific API functions
- [ ] `src/types/api.ts` - API response types
- [ ] `src/pages/OAuthCallbackPage.tsx` - OAuth callback handler
- [ ] `.env.example` - Environment variable template

### Modified Files

- [ ] `src/types/auth.ts` - Extended User and AuthTokens types
- [ ] `src/context/AuthContext.tsx` - Replace simulated auth with API calls
- [ ] `src/components/Auth/SocialLoginButtons.tsx` - Trigger OAuth flow
- [ ] `src/App.tsx` - Add OAuth callback route
- [ ] `.env` - API base URL configuration

### Files to Remove

- [ ] `src/utils/simulatedAuth.ts` - No longer needed (or keep for dev fallback)

---

## Testing Verification

- [ ] Create account with new email works
- [ ] Create account with existing email shows error
- [ ] Sign in with correct credentials works
- [ ] Sign in with wrong password shows error
- [ ] Page refresh maintains login state
- [ ] Sign out clears session
- [ ] Protected routes redirect when not authenticated
- [ ] Google OAuth flow works (if backend configured)
- [ ] Apple OAuth flow works (if backend configured)

---

## Notes

- Backend must be running and accessible for integration testing
- OAuth testing requires Google/Apple credentials configured in backend
- Development can use simulated auth as fallback if backend unavailable
