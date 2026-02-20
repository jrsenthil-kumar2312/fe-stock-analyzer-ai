# Quickstart: Authentication Pages

**Feature**: 002-login-page
**Date**: 2026-01-31

## Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher
- Existing project from 001-basic-chat-interface

## Setup

### 1. Install New Dependencies

```bash
npm install react-router-dom
```

### 2. Create Directory Structure

```bash
# Auth components
mkdir -p src/components/Auth
mkdir -p src/components/Layout

# Context and pages
mkdir -p src/context
mkdir -p src/pages
```

### 3. Create Type Definitions

Create `src/types/auth.ts`:

```typescript
export type AuthMethod = 'email' | 'google' | 'apple';

export interface User {
  email: string;
  authMethod: AuthMethod;
  createdAt: Date;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
}

export interface AuthResult {
  success: boolean;
  error?: string;
  user?: User;
}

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
```

### 4. Create Auth Context

Create `src/context/AuthContext.tsx`:

```typescript
import { createContext, useState, useContext, ReactNode } from 'react';
import { AuthState, AuthResult, User } from '../types/auth';
import { simulateSignIn, simulateSignUp, simulateSocialAuth } from '../utils/simulatedAuth';

interface AuthContextValue extends AuthState {
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (email: string, password: string) => Promise<AuthResult>;
  socialAuth: (provider: 'google' | 'apple') => Promise<AuthResult>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    isLoading: false,
  });

  const setLoading = (isLoading: boolean) => setState(s => ({ ...s, isLoading }));

  const setAuthenticated = (user: User) => setState({
    isAuthenticated: true,
    user,
    isLoading: false,
  });

  const signIn = async (email: string, password: string): Promise<AuthResult> => {
    setLoading(true);
    const result = await simulateSignIn(email, password);
    if (result.success && result.user) {
      setAuthenticated(result.user);
    } else {
      setLoading(false);
    }
    return result;
  };

  const signUp = async (email: string, password: string): Promise<AuthResult> => {
    setLoading(true);
    const result = await simulateSignUp(email, password);
    if (result.success && result.user) {
      setAuthenticated(result.user);
    } else {
      setLoading(false);
    }
    return result;
  };

  const socialAuth = async (provider: 'google' | 'apple'): Promise<AuthResult> => {
    setLoading(true);
    const result = await simulateSocialAuth(provider);
    if (result.success && result.user) {
      setAuthenticated(result.user);
    } else {
      setLoading(false);
    }
    return result;
  };

  const signOut = () => {
    setState({
      isAuthenticated: false,
      user: null,
      isLoading: false,
    });
  };

  return (
    <AuthContext.Provider value={{ ...state, signIn, signUp, socialAuth, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
```

### 5. Create Simulated Auth Service

Create `src/utils/simulatedAuth.ts`:

```typescript
import { AuthResult, User, AuthMethod } from '../types/auth';

// In-memory "database" for simulated auth
const registeredUsers = new Map<string, { password: string; authMethod: AuthMethod }>();

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function simulateSignUp(email: string, password: string): Promise<AuthResult> {
  await delay(1000); // Simulate network delay

  if (registeredUsers.has(email)) {
    return { success: false, error: 'An account with this email already exists' };
  }

  registeredUsers.set(email, { password, authMethod: 'email' });

  const user: User = {
    email,
    authMethod: 'email',
    createdAt: new Date(),
  };

  return { success: true, user };
}

export async function simulateSignIn(email: string, password: string): Promise<AuthResult> {
  await delay(1000); // Simulate network delay

  const stored = registeredUsers.get(email);

  if (!stored || stored.password !== password) {
    return { success: false, error: 'Invalid email or password' };
  }

  const user: User = {
    email,
    authMethod: stored.authMethod,
    createdAt: new Date(),
  };

  return { success: true, user };
}

export async function simulateSocialAuth(provider: 'google' | 'apple'): Promise<AuthResult> {
  await delay(1500); // Simulate OAuth flow delay

  const email = `user@${provider}.example.com`;

  if (!registeredUsers.has(email)) {
    registeredUsers.set(email, { password: '', authMethod: provider });
  }

  const user: User = {
    email,
    authMethod: provider,
    createdAt: new Date(),
  };

  return { success: true, user };
}
```

### 6. Create Validation Utilities

Create `src/utils/authValidation.ts`:

```typescript
export function validateEmail(email: string): string | undefined {
  if (!email.trim()) {
    return 'Email is required';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }
  return undefined;
}

export function validatePassword(password: string): string | undefined {
  if (!password) {
    return 'Password is required';
  }
  if (password.length < 8) {
    return 'Password must be at least 8 characters';
  }
  return undefined;
}

export function validateConfirmPassword(confirmPassword: string, password: string): string | undefined {
  if (!confirmPassword) {
    return 'Please confirm your password';
  }
  if (confirmPassword !== password) {
    return 'Passwords do not match';
  }
  return undefined;
}

export function validateTerms(agreed: boolean): string | undefined {
  if (!agreed) {
    return 'You must agree to the Terms of Service and Privacy Policy';
  }
  return undefined;
}
```

### 7. Update App.tsx with Routing

```typescript
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AuthPage } from './pages/AuthPage';
import { ChatPage } from './pages/ChatPage';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/auth" replace />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/chat" element={<ChatPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
```

## Development

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Testing Checklist

### Create Account Flow
1. Navigate to `/auth`
2. Enter valid email (e.g., `test@example.com`)
3. Enter password (8+ characters)
4. Enter matching confirm password
5. Check Terms checkbox
6. Click "CREATE ACCOUNT"
7. Verify redirect to `/chat`

### Sign In Flow
1. From Create Account, click "Sign In"
2. Enter previously registered email
3. Enter matching password
4. Click "SIGN IN"
5. Verify redirect to `/chat`

### Validation Testing
1. Submit empty form → See required field errors
2. Enter invalid email → See email format error
3. Enter short password → See minimum length error
4. Enter mismatched passwords → See mismatch error
5. Uncheck Terms → Cannot submit (Create Account)

### Social Login (Simulated)
1. Click "GOOGLE" button
2. Verify loading state
3. Verify redirect to `/chat` after delay
4. Sign out and try "APPLE" button

### Protected Routes
1. Navigate directly to `/chat` when not authenticated
2. Verify redirect to `/auth`

## File Structure After Setup

```
src/
├── components/
│   ├── Auth/
│   │   ├── AuthContainer.tsx
│   │   ├── CreateAccountForm.tsx
│   │   ├── SignInForm.tsx
│   │   ├── SocialLoginButtons.tsx
│   │   ├── FormDivider.tsx
│   │   ├── FormInput.tsx
│   │   ├── TermsCheckbox.tsx
│   │   ├── SubmitButton.tsx
│   │   ├── FormToggleLink.tsx
│   │   └── index.ts
│   ├── Layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── index.ts
│   └── Chat/ (existing)
├── context/
│   └── AuthContext.tsx
├── hooks/
│   ├── useAuth.ts (re-export from context)
│   └── useFormValidation.ts
├── pages/
│   ├── AuthPage.tsx
│   └── ChatPage.tsx
├── types/
│   ├── auth.ts
│   └── chat.ts (existing)
├── utils/
│   ├── authValidation.ts
│   ├── simulatedAuth.ts
│   └── ... (existing)
├── App.tsx (updated)
├── main.tsx
└── index.css
```
