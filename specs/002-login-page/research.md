# Research: Authentication Pages

**Feature**: 002-login-page
**Date**: 2026-01-31

## Research Topics

### 1. React Router Integration

**Decision**: Use React Router v6 for client-side routing

**Rationale**:
- Industry standard for React SPA routing
- Lightweight and well-maintained
- Supports protected routes pattern
- Compatible with existing Vite + React setup

**Alternatives Considered**:
- TanStack Router: More features but overkill for simple auth flow
- Next.js routing: Would require migration to Next.js framework
- Manual history API: Too low-level, reinventing the wheel

**Implementation Notes**:
- Install: `npm install react-router-dom`
- Use `BrowserRouter` at app root
- Use `Navigate` component for redirects
- Use `useNavigate` hook for programmatic navigation

### 2. Form Validation Approach

**Decision**: Custom validation hook with immediate feedback

**Rationale**:
- Lightweight, no additional dependencies
- Full control over validation timing and messages
- Consistent with existing codebase patterns
- Easy to test

**Alternatives Considered**:
- React Hook Form: Powerful but adds complexity for simple forms
- Formik: Heavier dependency, not needed for 2 forms
- Zod/Yup: Schema validation adds overhead for straightforward rules

**Validation Rules**:
- Email: Required, valid format (regex)
- Password: Required, minimum 8 characters
- Confirm Password: Required, must match password
- Terms: Required to be checked (Create Account only)

### 3. Authentication State Management

**Decision**: React Context with useState for auth state

**Rationale**:
- Minimal complexity for session-scoped auth
- No persistence required (per spec: simulated auth)
- Easy to wrap app with provider
- Clean separation from component logic

**Alternatives Considered**:
- Redux/Zustand: Overkill for simple boolean auth state
- Local Storage persistence: Out of scope per spec
- JWT handling: No real backend, not needed

**State Shape**:
```typescript
interface AuthState {
  isAuthenticated: boolean;
  user: { email: string } | null;
  isLoading: boolean;
}
```

### 4. Social Login UI (Simulated)

**Decision**: UI-only buttons that trigger simulated auth flow

**Rationale**:
- Real OAuth integration is out of scope
- Buttons demonstrate intended UX
- Same success flow as email auth
- Easy to upgrade to real OAuth later

**Implementation**:
- Google button: Shows Google logo, simulates instant auth
- Apple button: Shows Apple logo, simulates instant auth
- Both trigger same simulated auth success flow

### 5. Form Input Component Pattern

**Decision**: Reusable FormInput component with built-in label and error display

**Rationale**:
- Consistent styling across all inputs
- Centralized accessibility attributes
- Reduces repetition in form components
- Easy to maintain and update

**Component Props**:
```typescript
interface FormInputProps {
  label: string;
  type: 'email' | 'password' | 'text';
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
}
```

### 6. Password Visibility Toggle

**Decision**: Not included in initial implementation

**Rationale**:
- Not shown in mockup design
- Adds complexity without being required
- Can be added as enhancement later
- Focus on core requirements first

### 7. Loading State UX

**Decision**: Button shows spinner and "Creating..." / "Signing in..." text

**Rationale**:
- Clear feedback during simulated delay
- Prevents double submission
- Matches common UX patterns
- Simple CSS spinner, no extra dependencies

**Implementation**:
- Add `isSubmitting` state to form
- Button disabled when submitting
- Show spinner icon (Lucide `Loader2`) with rotation animation
- Text changes based on action

### 8. Error Display Pattern

**Decision**: Inline errors below each field + form-level error for auth failures

**Rationale**:
- Immediate feedback for validation errors
- Clear association between error and field
- Form-level error for server-side failures
- Accessible via aria-describedby

**Error Types**:
- Field validation: Below specific input
- Password mismatch: Below confirm password field
- Auth failure: Above submit button or below form

## Technology Stack Summary

| Category | Choice | Version |
|----------|--------|---------|
| Framework | React | 18.x |
| Language | TypeScript | 5.x |
| Routing | React Router | 6.x |
| Styling | Tailwind CSS | 4.x |
| Icons | Lucide React | latest |
| Build | Vite | 6.x |
| Testing | Vitest + RTL | latest |

## Dependencies to Install

```bash
npm install react-router-dom
```

No other new dependencies required. Project already has:
- React, React DOM
- TypeScript
- Tailwind CSS with @tailwindcss/postcss
- Lucide React
- Vite
