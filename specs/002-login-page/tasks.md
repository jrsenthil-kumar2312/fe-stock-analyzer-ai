# Tasks: Authentication Pages (Login & Create Account)

**Input**: Design documents from `/specs/002-login-page/`
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/components.md, quickstart.md

**Tests**: Not explicitly requested in spec. Tests are excluded from this task list.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root (per plan.md)

---

## Phase 1: Setup (Project Dependencies & Structure)

**Purpose**: Install new dependencies and create directory structure for authentication feature

- [x] T001 Install React Router: `npm install react-router-dom`
- [x] T002 [P] Create directory structure: src/components/Auth, src/components/Layout, src/context, src/pages
- [x] T003 [P] Create TypeScript interfaces in src/types/auth.ts (User, AuthState, AuthResult, AuthMethod, form state interfaces)

---

## Phase 2: Foundational (Shared Types, Utilities & Context)

**Purpose**: Core infrastructure that ALL user stories depend on - types, validation, simulated auth, and context

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Create validation functions in src/utils/authValidation.ts (validateEmail, validatePassword, validateConfirmPassword, validateTerms)
- [x] T005 [P] Create simulated auth service in src/utils/simulatedAuth.ts (simulateSignUp, simulateSignIn, simulateSocialAuth)
- [x] T006 Implement AuthContext provider in src/context/AuthContext.tsx (AuthProvider, useAuth hook export)
- [x] T007 [P] Create useAuth hook re-export in src/hooks/useAuth.ts
- [x] T008 [P] Create Header component in src/components/Layout/Header.tsx (STOCKAPP logo, nav links)
- [x] T009 [P] Create Footer component in src/components/Layout/Footer.tsx (legal links, system status)
- [x] T010 Create Layout barrel export in src/components/Layout/index.ts

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Create Account with Email (Priority: P1) 🎯 MVP

**Goal**: User can fill out registration form with email, password, confirm password, agree to terms, and be redirected to chat interface

**Independent Test**: Open app → see Create Account form → fill all fields → check Terms → click "CREATE ACCOUNT" → redirected to /chat

### Shared Form Components for User Story 1

- [x] T011 [P] [US1] Create FormInput component in src/components/Auth/FormInput.tsx (label, input, error display, accessibility attrs)
- [x] T012 [P] [US1] Create FormDivider component in src/components/Auth/FormDivider.tsx (horizontal line with centered text)
- [x] T013 [P] [US1] Create SubmitButton component in src/components/Auth/SubmitButton.tsx (loading state, disabled state, spinner)
- [x] T014 [P] [US1] Create FormToggleLink component in src/components/Auth/FormToggleLink.tsx (switch between forms)
- [x] T015 [P] [US1] Create TermsCheckbox component in src/components/Auth/TermsCheckbox.tsx (checkbox with Terms/Privacy links)

### Create Account Form Implementation

- [x] T016 [US1] Create CreateAccountForm component in src/components/Auth/CreateAccountForm.tsx (form state, validation, submission)
- [x] T017 [US1] Create AuthContainer component in src/components/Auth/AuthContainer.tsx (Header, form toggle, Footer)
- [x] T018 [US1] Create Auth barrel export in src/components/Auth/index.ts
- [x] T019 [US1] Update root barrel export in src/components/index.ts to include Auth and Layout

### Routing & Pages for User Story 1

- [x] T020 [US1] Create AuthPage component in src/pages/AuthPage.tsx (redirect if authenticated, render AuthContainer)
- [x] T021 [US1] Create ChatPage component in src/pages/ChatPage.tsx (redirect if not authenticated, render ChatContainer)
- [x] T022 [US1] Update src/App.tsx with BrowserRouter, AuthProvider, and Routes (/auth, /chat, / redirect)
- [x] T023 [US1] Verify create account flow: fill form → submit → redirect to /chat → see chat interface

**Checkpoint**: User Story 1 complete - core registration functionality works, can create account and access chat

---

## Phase 4: User Story 2 - Create Account with Social Login (Priority: P2)

**Goal**: User can click Google or Apple button to authenticate via simulated social login

**Independent Test**: Open Create Account page → click Google button → loading state → redirected to /chat

### Implementation for User Story 2

- [x] T024 [US2] Create SocialLoginButtons component in src/components/Auth/SocialLoginButtons.tsx (Google, Apple buttons with icons)
- [x] T025 [US2] Integrate SocialLoginButtons into CreateAccountForm in src/components/Auth/CreateAccountForm.tsx
- [x] T026 [US2] Update Auth barrel export in src/components/Auth/index.ts with SocialLoginButtons
- [x] T027 [US2] Verify social login flow: click Google/Apple → loading → redirect to /chat

**Checkpoint**: User Story 2 complete - social login buttons work independently

---

## Phase 5: User Story 3 - Sign In with Email (Priority: P3)

**Goal**: Existing user can switch to Sign In form, enter credentials, and access their account

**Independent Test**: Create account → sign out → click "Sign In" → enter credentials → redirected to /chat

### Implementation for User Story 3

- [x] T028 [US3] Create SignInForm component in src/components/Auth/SignInForm.tsx (email, password, validation, submission)
- [x] T029 [US3] Integrate SocialLoginButtons into SignInForm in src/components/Auth/SignInForm.tsx
- [x] T030 [US3] Update AuthContainer to toggle between CreateAccountForm and SignInForm in src/components/Auth/AuthContainer.tsx
- [x] T031 [US3] Update Auth barrel export in src/components/Auth/index.ts with SignInForm
- [x] T032 [US3] Add signOut function call somewhere accessible (e.g., chat header or temp button for testing)
- [x] T033 [US3] Verify sign in flow: create account → sign out → sign in with same email → redirect to /chat

**Checkpoint**: User Story 3 complete - existing users can sign in independently

---

## Phase 6: User Story 4 - Form Input Validation (Priority: P4)

**Goal**: Users receive immediate validation feedback on all form fields

**Independent Test**: Enter invalid email → see error → fix it → error clears → enter short password → see error

### Implementation for User Story 4

- [x] T034 [US4] Add onBlur validation to FormInput component in src/components/Auth/FormInput.tsx
- [x] T035 [US4] Implement field-level validation in CreateAccountForm (validate on blur, clear on valid input)
- [x] T036 [US4] Implement field-level validation in SignInForm (validate on blur, clear on valid input)
- [x] T037 [US4] Verify validation UX: empty field → blur → error appears → enter valid value → error clears

**Checkpoint**: User Story 4 complete - validation provides immediate feedback

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final validation, edge cases, and code quality

- [x] T038 [P] Verify empty form prevention: all fields empty → submit → see all validation errors
- [x] T039 [P] Verify password mismatch: passwords don't match → submit → see "Passwords do not match" error
- [x] T040 [P] Verify Terms requirement: Terms unchecked → submit → see Terms error (Create Account only)
- [x] T041 [P] Verify duplicate email handling: create account → sign out → create with same email → see "already exists" error
- [x] T042 [P] Verify invalid sign in: sign in with wrong password → see "Invalid email or password" error
- [x] T043 Verify protected route: navigate directly to /chat when not authenticated → redirect to /auth
- [x] T044 Verify authenticated redirect: navigate to /auth when authenticated → redirect to /chat
- [x] T045 Verify dark theme consistency: all components use correct bg-dark-* and text colors per ui-design.md
- [x] T046 Run `npm run build` to verify production build succeeds

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational phase completion
- **Polish (Phase 7)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories. **This is the MVP.**
- **User Story 2 (P2)**: Can start after US1 shared components exist - Adds SocialLoginButtons to CreateAccountForm
- **User Story 3 (P3)**: Can start after US1 shared components exist - Creates SignInForm, needs form toggle in AuthContainer
- **User Story 4 (P4)**: Can start after US1 and US3 form components exist - Enhances validation UX

### Within Each User Story

- Shared components before form components
- Form components before container components
- Container components before page components
- Page components before App.tsx routing updates
- Verify each story works before moving to next

### Parallel Opportunities

**Setup Phase (T001-T003)**:
- T002 and T003 can run in parallel (different directories/files)

**Foundational Phase (T004-T010)**:
- T005 and T004 can run in parallel (different files)
- T007, T008, T009 can all run in parallel (different files)

**User Story 1 (T011-T023)**:
- T011, T012, T013, T014, T015 can all run in parallel (leaf components)
- T016 depends on T011-T015 (CreateAccountForm uses all shared components)

**User Story 2 (T024-T027)**:
- T024 is the main work; T025-T027 are sequential integrations

**Polish Phase (T038-T046)**:
- T038, T039, T040, T041, T042 can all run in parallel (independent validation tests)

---

## Parallel Example: User Story 1 Shared Components

```bash
# Launch all shared form components together:
Task: "Create FormInput component in src/components/Auth/FormInput.tsx"
Task: "Create FormDivider component in src/components/Auth/FormDivider.tsx"
Task: "Create SubmitButton component in src/components/Auth/SubmitButton.tsx"
Task: "Create FormToggleLink component in src/components/Auth/FormToggleLink.tsx"
Task: "Create TermsCheckbox component in src/components/Auth/TermsCheckbox.tsx"

# Then form and container components:
Task: "Create CreateAccountForm component in src/components/Auth/CreateAccountForm.tsx"
Task: "Create AuthContainer component in src/components/Auth/AuthContainer.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (types, validation, auth context, layout components)
3. Complete Phase 3: User Story 1 (create account form, routing)
4. **STOP and VALIDATE**: Test creating an account and accessing chat
5. Deploy/demo if ready - this is a functional auth gate!

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add User Story 1 → Test create account → **Deploy (MVP!)**
3. Add User Story 2 → Test social login → Deploy
4. Add User Story 3 → Test sign in → Deploy
5. Add User Story 4 → Test validation UX → Deploy
6. Polish → Final validation → Production ready

### Story Independence

Each user story can be demonstrated independently:
- **US1**: "Users can create accounts with email/password"
- **US2**: "Users can sign up with one click using Google/Apple"
- **US3**: "Returning users can sign in to their accounts"
- **US4**: "Users get immediate feedback on form errors"

---

## Task Summary

| Phase | Tasks | Parallel Tasks |
|-------|-------|----------------|
| Setup | 3 | 2 |
| Foundational | 7 | 5 |
| User Story 1 (MVP) | 13 | 5 |
| User Story 2 | 4 | 0 |
| User Story 3 | 6 | 0 |
| User Story 4 | 4 | 0 |
| Polish | 9 | 5 |
| **Total** | **46** | **17** |

---

## Notes

- [P] tasks = different files, no dependencies on incomplete tasks
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- MVP (User Story 1) provides full create account functionality with ~23 tasks (Setup + Foundational + US1)
