# Implementation Plan: Authentication Pages (Login & Create Account)

**Branch**: `002-login-page` | **Date**: 2026-01-31 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-login-page/spec.md`
**UI Reference**: [ui-design.md](./ui-design.md)

## Summary

Build authentication pages (Create Account and Sign In) for StockApp that gate access to the chat interface. Features include email/password registration with password confirmation, social login buttons (Google/Apple - UI only, simulated), form validation, Terms agreement checkbox, and seamless toggle between Create Account and Sign In views. Implementation uses React with Tailwind CSS (same stack as 001-basic-chat-interface) with routing to connect authentication flow to the chat interface.

## Technical Context

**Language/Version**: TypeScript 5.x with React 18.x
**Primary Dependencies**: React, Tailwind CSS, Lucide React (icons), React Router (routing)
**Storage**: In-memory state (React useState/useContext) - simulated auth, no backend
**Testing**: Vitest with React Testing Library
**Target Platform**: Modern web browsers (latest 2 versions of Chrome, Firefox, Safari, Edge)
**Project Type**: Web frontend (single-page application)
**Performance Goals**: Form renders within 2 seconds, validation feedback within 100ms, smooth transitions
**Constraints**: No real backend auth, simulated authentication only
**Scale/Scope**: Single-user, session-scoped authentication state

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| Component-based architecture | PASS | React components are self-contained and testable |
| Test coverage | PASS | Unit tests for form components and auth hook |
| Simplicity | PASS | Minimal new dependencies (only adding React Router) |
| Accessibility | PASS | Form labels, error associations, keyboard navigation |
| Consistency | PASS | Reuses existing dark theme colors and patterns |

**Gate Result**: PASS - No violations requiring justification.

## Project Structure

### Documentation (this feature)

```text
specs/002-login-page/
├── spec.md              # Feature specification
├── plan.md              # This file
├── ui-design.md         # UI design specification
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (component contracts)
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── Auth/
│   │   ├── AuthContainer.tsx       # Main auth wrapper, form toggle state
│   │   ├── CreateAccountForm.tsx   # Registration form component
│   │   ├── SignInForm.tsx          # Login form component
│   │   ├── SocialLoginButtons.tsx  # Google/Apple buttons (shared)
│   │   ├── FormDivider.tsx         # "OR REGISTER WITH" / "OR SIGN IN WITH"
│   │   ├── FormInput.tsx           # Reusable input with label and error
│   │   ├── TermsCheckbox.tsx       # Terms agreement checkbox
│   │   ├── SubmitButton.tsx        # CTA button with loading state
│   │   ├── FormToggleLink.tsx      # Switch between Sign In/Create Account
│   │   └── index.ts                # Component exports
│   ├── Layout/
│   │   ├── Header.tsx              # STOCKAPP logo + nav links
│   │   ├── Footer.tsx              # Legal links + system status
│   │   └── index.ts                # Layout exports
│   ├── Chat/                       # (existing from 001)
│   └── index.ts                    # Root component exports
├── hooks/
│   ├── useAuth.ts                  # Authentication state management
│   ├── useFormValidation.ts        # Form validation logic
│   ├── useChat.ts                  # (existing)
│   └── useAutoScroll.ts            # (existing)
├── types/
│   ├── auth.ts                     # Auth-related TypeScript interfaces
│   └── chat.ts                     # (existing)
├── utils/
│   ├── authValidation.ts           # Email/password validation functions
│   ├── simulatedAuth.ts            # Mock authentication service
│   ├── messageFactory.ts           # (existing)
│   ├── validation.ts               # (existing)
│   ├── suggestions.ts              # (existing)
│   └── simulatedResponses.ts       # (existing)
├── context/
│   └── AuthContext.tsx             # Auth state context provider
├── pages/
│   ├── AuthPage.tsx                # Authentication page (login/register)
│   └── ChatPage.tsx                # Chat interface page (protected)
├── App.tsx                         # Updated: routing + auth provider
├── main.tsx                        # Application entry point
└── index.css                       # Tailwind imports and dark theme
```

**Structure Decision**: Extends existing single frontend project structure. New components organized in `Auth/` and `Layout/` folders. Added `pages/` for route-based page components, `context/` for auth state management. Reuses existing dark theme configuration from 001-basic-chat-interface.

## Component Visual Mapping

| Component | Background | Text | Border |
|-----------|------------|------|--------|
| Page background | `bg-dark-900` | - | - |
| Form container | transparent | - | - |
| Input fields | `bg-dark-700` | `text-white` | `border-dark-500` |
| Input focus | `bg-dark-700` | `text-white` | `border-blue-500` |
| Input error | `bg-dark-700` | `text-white` | `border-red-500` |
| Social buttons | `bg-dark-600` | `text-white` | `border-dark-400` |
| Submit button | `bg-emerald-500` | `text-white` | - |
| Submit disabled | `bg-emerald-500/50` | `text-white/50` | - |
| Header | transparent | `text-gray-400` | - |
| Footer | transparent | `text-gray-500` | - |
| Error message | - | `text-red-500` | - |
| Link text | - | `text-blue-400` | - |

## Routing Strategy

```text
/           → Redirect to /auth (if unauthenticated) or /chat (if authenticated)
/auth       → AuthPage (Create Account / Sign In forms)
/chat       → ChatPage (protected, requires authentication)
```

## Authentication Flow (Simulated)

1. User submits Create Account or Sign In form
2. `simulatedAuth.ts` performs mock validation:
   - Create Account: Always succeeds if validation passes (stores email in memory)
   - Sign In: Succeeds if email matches previously "registered" email
3. On success: Set auth state, redirect to `/chat`
4. On failure: Display appropriate error message
5. Protected routes check auth state, redirect to `/auth` if not authenticated

## Complexity Tracking

> No complexity violations. Design follows minimal viable approach.

| Aspect | Decision | Rationale |
|--------|----------|-----------|
| State management | React Context | Simple auth state shared across routes |
| Routing | React Router | Standard SPA routing, lightweight |
| Form state | Local useState | Each form manages its own state |
| Validation | Custom hook | Reusable validation logic |
| Styling | Tailwind CSS + existing theme | Consistency with chat interface |
