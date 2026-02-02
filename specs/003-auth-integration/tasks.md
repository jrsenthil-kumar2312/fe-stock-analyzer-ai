# Tasks: Frontend Authentication Integration

**Input**: Design documents from `/specs/003-auth-integration/`
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/api-types.md, research.md, quickstart.md

**Tests**: Not explicitly requested in spec. Tests are excluded from this task list.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4, US5, US6)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root (per plan.md)

---

## Phase 1: Setup (Environment & Configuration)

**Purpose**: Configure environment variables and create base files needed by all stories

- [x] T001 Create environment variable template in .env.example (VITE_API_BASE_URL, VITE_USE_SIMULATED_AUTH)
- [x] T002 [P] Create local environment file .env with development API URL (http://localhost:8080)

---

## Phase 2: Foundational (API Infrastructure & Types)

**Purpose**: Core API client and types that ALL user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

### TypeScript Types

- [x] T003 Create API response types in src/types/api.ts (ApiResponse, ApiErrorResponse, ApiResult, ApiUser, AuthApiResponse, OAuthApiResponse, TokenRefreshApiResponse, OAuthInitApiResponse, ProfileApiResponse, request types, AuthErrorCode, ERROR_MESSAGES, isApiError, getErrorMessage)
- [x] T004 [P] Update User type in src/types/auth.ts (add id, username, firstName, lastName, timezone, isActive, createdAt, updatedAt; update AuthState to include isInitializing and error)
- [x] T005 [P] Add AuthTokens interface and OAuthProvider type in src/types/auth.ts

### Token Storage Utilities

- [x] T006 Create token storage utilities in src/utils/tokenStorage.ts (STORAGE_KEYS, getRefreshToken, setRefreshToken, clearTokens, getTokenExpiry, setTokenExpiry, isTokenExpiringSoon, TOKEN_REFRESH_THRESHOLD_MS)

### Base API Client

- [x] T007 Create base API client in src/utils/api.ts (API_BASE_URL from env, apiClient function with auth header injection, JSON parsing, error transformation, network error handling)

### Auth API Functions

- [x] T008 Create auth API functions in src/utils/authApi.ts (register, login, logout, refreshToken, getProfile, transformUser helper)

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 & 2 - Email Registration & Login Integration (Priority: P1) 🎯 MVP

**Goal**: Users can create accounts and sign in with email/password via real backend API

**Independent Test**: Fill Create Account form → Submit → Backend API called → Tokens stored → Redirected to /chat → Sign out → Sign in with same credentials → Redirected to /chat

### AuthContext Integration

- [x] T009 [US1/US2] Refactor AuthContext in src/context/AuthContext.tsx: replace simulatedAuth imports with authApi imports
- [x] T010 [US1/US2] Update signUp function in src/context/AuthContext.tsx to call authApi.register, store tokens via tokenStorage, transform and store user
- [x] T011 [US1/US2] Update signIn function in src/context/AuthContext.tsx to call authApi.login, store tokens via tokenStorage, transform and store user
- [x] T012 [US1/US2] Update signOut function in src/context/AuthContext.tsx to call authApi.logout, clear tokens via tokenStorage.clearTokens()
- [x] T013 [US1/US2] Add error state management to AuthContext (setError, clearError functions exposed in context value)

### Form Error Handling

- [x] T014 [P] [US1/US2] Update CreateAccountForm in src/components/Auth/CreateAccountForm.tsx to display API error messages from context
- [x] T015 [P] [US1/US2] Update SignInForm in src/components/Auth/SignInForm.tsx to display API error messages from context

### Verification

- [ ] T016 [US1/US2] Verify registration flow: fill form → submit → see loading → redirected to /chat → user email displayed
- [ ] T017 [US1/US2] Verify login flow: sign out → sign in → redirected to /chat
- [ ] T018 [US1/US2] Verify duplicate email error: register with existing email → see "Email is already registered" error
- [ ] T019 [US1/US2] Verify invalid credentials error: sign in with wrong password → see "Invalid email or password" error

**Checkpoint**: User Stories 1 & 2 complete - email authentication works end-to-end

---

## Phase 4: User Story 5 - Token Management & Persistence (Priority: P1)

**Goal**: Users remain logged in across page refreshes, tokens auto-refresh before expiry

**Independent Test**: Login → Refresh page → Still authenticated → Wait near expiry → Token auto-refreshes → Sign out → Tokens cleared

### Token Persistence on App Load

- [x] T020 [US5] Add isInitializing state to AuthContext in src/context/AuthContext.tsx
- [x] T021 [US5] Implement initializeAuth function in AuthContext that checks for stored refresh token on mount, calls refreshToken API, loads user profile
- [x] T022 [US5] Add useEffect in AuthContext to call initializeAuth on component mount

### Automatic Token Refresh

- [x] T023 [US5] Implement scheduleTokenRefresh function in AuthContext that sets a timer to refresh tokens 5 minutes before expiry
- [x] T024 [US5] Call scheduleTokenRefresh after successful login, registration, or token refresh
- [x] T025 [US5] Clear refresh timer on sign out and component unmount

### Multi-Tab Sync

- [x] T026 [US5] Add storage event listener in AuthContext to detect sign out from other tabs (listen for refresh_token key removal)

### Verification

- [ ] T027 [US5] Verify page refresh persistence: login → refresh page → still authenticated at /chat
- [ ] T028 [US5] Verify expired refresh token handling: clear localStorage manually → refresh page → redirected to /auth
- [ ] T029 [US5] Verify sign out clears tokens: sign out → check localStorage → tokens removed

**Checkpoint**: User Story 5 complete - token management works transparently

---

## Phase 5: User Story 3 - Google OAuth Integration (Priority: P2)

**Goal**: Users can sign in with Google via OAuth redirect flow

**Independent Test**: Click Google button → Redirected to Google → Authorize → Callback handled → Tokens stored → Redirected to /chat

### OAuth API Functions

- [x] T030 [US3] Add initiateOAuth function to src/utils/authApi.ts (calls GET /api/v1/auth/google, returns authorize_url and state)
- [x] T031 [US3] Add handleOAuthCallback function to src/utils/authApi.ts (sends code and state to backend callback endpoint)
- [x] T032 [US3] Add OAuth state storage functions to src/utils/tokenStorage.ts (setOAuthState, getOAuthState, clearOAuthState using sessionStorage)

### OAuth Callback Page

- [x] T033 [US3] Create OAuthCallbackPage component in src/pages/OAuthCallbackPage.tsx (extracts code/state from URL, validates state, calls handleOAuthCallback, stores tokens, redirects to /chat or shows error)
- [x] T034 [US3] Add OAuth callback route to src/App.tsx (/auth/callback/:provider → OAuthCallbackPage)

### Social Button Integration

- [x] T035 [US3] Update SocialLoginButtons in src/components/Auth/SocialLoginButtons.tsx to call initiateOAuth('google'), store state, redirect to authorize_url
- [x] T036 [US3] Add loading state to Google button while initiating OAuth

### AuthContext OAuth Integration

- [x] T037 [US3] Add handleOAuthSuccess function to AuthContext that stores tokens and sets user (called from OAuthCallbackPage)
- [x] T038 [US3] Export handleOAuthSuccess from useAuth hook

### Verification

- [ ] T039 [US3] Verify Google OAuth flow: click Google → redirected → authorize → callback → tokens stored → redirected to /chat
- [ ] T040 [US3] Verify OAuth error handling: cancel authorization → redirected back with error → error message displayed

**Checkpoint**: User Story 3 complete - Google OAuth works end-to-end

---

## Phase 6: User Story 4 - Apple OAuth Integration (Priority: P2)

**Goal**: Users can sign in with Apple via OAuth redirect flow

**Independent Test**: Click Apple button → Redirected to Apple → Authorize → Callback handled → Tokens stored → Redirected to /chat

### Apple-Specific Implementation

- [x] T041 [US4] Add Apple OAuth initiation to src/utils/authApi.ts (calls GET /api/v1/auth/apple)
- [x] T042 [US4] Update OAuthCallbackPage in src/pages/OAuthCallbackPage.tsx to handle Apple's POST callback format (form-encoded body)
- [x] T043 [US4] Update SocialLoginButtons in src/components/Auth/SocialLoginButtons.tsx to call initiateOAuth('apple') for Apple button
- [x] T044 [US4] Add loading state to Apple button while initiating OAuth

### Verification

- [ ] T045 [US4] Verify Apple OAuth flow: click Apple → redirected → authorize → callback → tokens stored → redirected to /chat

**Checkpoint**: User Story 4 complete - Apple OAuth works end-to-end

---

## Phase 7: User Story 6 - API Error Handling (Priority: P3)

**Goal**: All API errors display user-friendly messages

**Independent Test**: Simulate network failure → See connection error → Simulate 500 → See server error → Simulate validation error → See field error

### Enhanced Error Handling

- [x] T046 [US6] Update api.ts error handling to detect network errors (fetch fails) and return "Unable to connect. Please check your internet connection."
- [x] T047 [US6] Update api.ts to handle 500 errors with "Something went wrong. Please try again later."
- [x] T048 [US6] Update api.ts to handle rate limit errors (429) with "Too many attempts. Please wait and try again."
- [ ] T049 [US6] Update CreateAccountForm to display field-specific errors from API validation response (error.details.field)
- [ ] T050 [US6] Update SignInForm to display field-specific errors from API validation response

### Verification

- [ ] T051 [US6] Verify network error handling: disable network → attempt login → see connection error message
- [ ] T052 [US6] Verify account locked error: trigger lockout (5 failed logins) → see "Account temporarily locked" message

**Checkpoint**: User Story 6 complete - all errors handled gracefully

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Final validation and edge case handling

- [ ] T053 [P] Verify protected route redirect: navigate to /chat when not authenticated → redirected to /auth
- [ ] T054 [P] Verify authenticated redirect: navigate to /auth when authenticated → redirected to /chat
- [ ] T055 [P] Verify simulated auth fallback: set VITE_USE_SIMULATED_AUTH=true → simulated auth still works for development
- [x] T056 Run `npm run build` to verify production build succeeds with all changes
- [ ] T057 Run quickstart.md validation: follow all verification steps in quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories 1 & 2 (Phase 3)**: Depend on Foundational - MVP functionality
- **User Story 5 (Phase 4)**: Depends on Phase 3 - token persistence builds on auth
- **User Stories 3 & 4 (Phases 5-6)**: Depend on Foundational - OAuth is independent of email auth
- **User Story 6 (Phase 7)**: Depends on Foundational - error handling applies to all
- **Polish (Phase 8)**: Depends on all user stories being complete

### User Story Dependencies

- **User Stories 1 & 2 (P1)**: Combined because they share AuthContext changes. No dependencies on other stories. **This is the MVP.**
- **User Story 5 (P1)**: Can start after US1/US2 complete - adds persistence to existing auth
- **User Story 3 (P2)**: Can start after Foundational - independent OAuth flow
- **User Story 4 (P2)**: Can start after US3 - shares OAuth infrastructure
- **User Story 6 (P3)**: Can start after Foundational - enhances error messages

### Within Each User Story

- Types before utilities
- Utilities before API functions
- API functions before context integration
- Context before component updates
- Component updates before verification

### Parallel Opportunities

**Setup Phase (T001-T002)**:
- T001 and T002 can run in parallel (different files)

**Foundational Phase (T003-T008)**:
- T004 and T005 can run in parallel (different sections of same file, but both types)
- T003 must complete before T007 (api.ts uses types)
- T006 must complete before T008 (authApi uses tokenStorage)

**User Stories 1 & 2 (T009-T019)**:
- T014 and T015 can run in parallel (different form components)

**User Story 5 (T020-T029)**:
- Most tasks are sequential (building on AuthContext changes)

**User Stories 3 & 4 (T030-T045)**:
- US3 and US4 can run in parallel after OAuth infrastructure is set up

**Polish Phase (T053-T057)**:
- T053, T054, T055 can all run in parallel (independent verifications)

---

## Implementation Strategy

### MVP First (User Stories 1 & 2 + Story 5)

1. Complete Phase 1: Setup (environment)
2. Complete Phase 2: Foundational (types, API client, auth API)
3. Complete Phase 3: User Stories 1 & 2 (email registration & login)
4. Complete Phase 4: User Story 5 (token persistence)
5. **STOP and VALIDATE**: Test full email auth flow with persistence
6. Deploy/demo if ready - this is a functional backend-integrated auth!

### Incremental Delivery

1. Setup + Foundational → API infrastructure ready
2. Add User Stories 1 & 2 → Test email auth → **Deploy (MVP!)**
3. Add User Story 5 → Test token persistence → Deploy
4. Add User Story 3 → Test Google OAuth → Deploy
5. Add User Story 4 → Test Apple OAuth → Deploy
6. Add User Story 6 → Test error handling → Deploy
7. Polish → Final validation → Production ready

### Story Independence

Each user story can be demonstrated independently:
- **US1 & US2**: "Users can create accounts and sign in with email"
- **US5**: "Users stay logged in across page refreshes"
- **US3**: "Users can sign in with Google"
- **US4**: "Users can sign in with Apple"
- **US6**: "Users see helpful error messages when things go wrong"

---

## Task Summary

| Phase | Tasks | Parallel Tasks |
|-------|-------|----------------|
| Setup | 2 | 1 |
| Foundational | 6 | 2 |
| User Stories 1 & 2 (MVP) | 11 | 2 |
| User Story 5 | 10 | 0 |
| User Story 3 | 11 | 0 |
| User Story 4 | 5 | 0 |
| User Story 6 | 7 | 0 |
| Polish | 5 | 3 |
| **Total** | **57** | **8** |

---

## Notes

- [P] tasks = different files, no dependencies on incomplete tasks
- [Story] label maps task to specific user story for traceability
- US1 and US2 are combined because they share the same AuthContext refactoring
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- MVP (User Stories 1, 2, 5) provides full email auth with persistence (~29 tasks through Phase 4)
- OAuth stories (US3, US4) can be deferred if backend OAuth not configured yet
