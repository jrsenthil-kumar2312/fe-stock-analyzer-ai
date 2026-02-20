# Component Contracts: Authentication Pages

**Feature**: 002-login-page
**Date**: 2026-01-31

## Auth Components

### AuthContainer

Main container component that manages the toggle between Create Account and Sign In forms.

**Location**: `src/components/Auth/AuthContainer.tsx`

**Props**: None

**Internal State**:
- `mode: 'createAccount' | 'signIn'` - Current form mode

**Behavior**:
- Renders Header, form content, and Footer
- Toggles between CreateAccountForm and SignInForm based on mode
- Passes onToggle callback to forms for switching views
- Centers form content vertically and horizontally

**Renders**:
```tsx
<div className="min-h-screen bg-dark-900 flex flex-col">
  <Header />
  <main className="flex-1 flex items-center justify-center px-4">
    {mode === 'createAccount' ? (
      <CreateAccountForm onToggle={() => setMode('signIn')} />
    ) : (
      <SignInForm onToggle={() => setMode('createAccount')} />
    )}
  </main>
  <Footer />
</div>
```

---

### CreateAccountForm

Registration form with email, password, confirm password, terms checkbox.

**Location**: `src/components/Auth/CreateAccountForm.tsx`

**Props**:
```typescript
interface CreateAccountFormProps {
  onToggle: () => void; // Switch to Sign In view
}
```

**Internal State**:
- Form values (email, password, confirmPassword, agreeToTerms)
- Form errors
- isSubmitting

**Behavior**:
- Validates all fields on submit
- Validates individual fields on blur
- Calls auth context signUp on valid submission
- Shows loading state during submission
- Displays errors inline below fields

**Renders**:
```tsx
<div className="w-full max-w-[400px]">
  <h1>Join the Future</h1>
  <p>Unlock premium AI analysis and real-time insights.</p>
  <SocialLoginButtons />
  <FormDivider text="OR REGISTER WITH" />
  <form>
    <FormInput label="EMAIL ADDRESS" type="email" ... />
    <FormInput label="PASSWORD" type="password" ... />
    <FormInput label="CONFIRM PASSWORD" type="password" ... />
    <TermsCheckbox checked={...} onChange={...} error={...} />
    <SubmitButton text="CREATE ACCOUNT" loading={isSubmitting} />
  </form>
  <FormToggleLink
    text="Already have an account?"
    linkText="Sign In"
    onClick={onToggle}
  />
</div>
```

---

### SignInForm

Login form with email and password fields.

**Location**: `src/components/Auth/SignInForm.tsx`

**Props**:
```typescript
interface SignInFormProps {
  onToggle: () => void; // Switch to Create Account view
}
```

**Internal State**:
- Form values (email, password)
- Form errors
- isSubmitting

**Behavior**:
- Validates fields on submit
- Calls auth context signIn on valid submission
- Shows loading state during submission
- Displays errors inline below fields

**Renders**:
```tsx
<div className="w-full max-w-[400px]">
  <h1>Welcome Back</h1>
  <p>Sign in to access your account</p>
  <SocialLoginButtons />
  <FormDivider text="OR SIGN IN WITH" />
  <form>
    <FormInput label="EMAIL ADDRESS" type="email" ... />
    <FormInput label="PASSWORD" type="password" ... />
    <SubmitButton text="SIGN IN" loading={isSubmitting} />
  </form>
  <FormToggleLink
    text="Don't have an account?"
    linkText="Create Account"
    onClick={onToggle}
  />
</div>
```

---

### SocialLoginButtons

Google and Apple login buttons (simulated).

**Location**: `src/components/Auth/SocialLoginButtons.tsx`

**Props**: None (uses auth context internally)

**Behavior**:
- Renders two buttons side by side
- Clicking triggers simulated social auth flow
- Uses Lucide icons for logos (or custom SVG)

**Renders**:
```tsx
<div className="flex gap-4">
  <button className="flex-1 h-11 bg-dark-600 border border-dark-400 rounded-lg">
    <GoogleIcon /> GOOGLE
  </button>
  <button className="flex-1 h-11 bg-dark-600 border border-dark-400 rounded-lg">
    <AppleIcon /> APPLE
  </button>
</div>
```

---

### FormDivider

Divider with centered text between social buttons and email form.

**Location**: `src/components/Auth/FormDivider.tsx`

**Props**:
```typescript
interface FormDividerProps {
  text: string; // "OR REGISTER WITH" or "OR SIGN IN WITH"
}
```

**Renders**:
```tsx
<div className="flex items-center gap-4 my-6">
  <div className="flex-1 h-px bg-dark-500" />
  <span className="text-xs text-gray-500 uppercase tracking-wide">{text}</span>
  <div className="flex-1 h-px bg-dark-500" />
</div>
```

---

### FormInput

Reusable input field with label and error display.

**Location**: `src/components/Auth/FormInput.tsx`

**Props**:
```typescript
interface FormInputProps {
  label: string;
  type: 'email' | 'password' | 'text';
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
}
```

**Behavior**:
- Shows label above input
- Shows error below input when present
- Applies error styling (red border) when error exists
- Associates label and error with input for accessibility

**Renders**:
```tsx
<div className="mb-4">
  <label className="block text-xs text-gray-400 uppercase tracking-wide mb-2">
    {label}
  </label>
  <input
    type={type}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    onBlur={onBlur}
    placeholder={placeholder}
    autoComplete={autoComplete}
    className={`w-full h-11 px-4 bg-dark-700 border rounded-lg text-white
      ${error ? 'border-red-500' : 'border-dark-500'}
      focus:border-blue-500 focus:outline-none`}
    aria-invalid={!!error}
    aria-describedby={error ? `${label}-error` : undefined}
  />
  {error && (
    <p id={`${label}-error`} className="mt-1 text-xs text-red-500">
      {error}
    </p>
  )}
</div>
```

---

### TermsCheckbox

Checkbox for Terms of Service and Privacy Policy agreement.

**Location**: `src/components/Auth/TermsCheckbox.tsx`

**Props**:
```typescript
interface TermsCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
}
```

**Renders**:
```tsx
<div className="mb-6">
  <label className="flex items-start gap-3 cursor-pointer">
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="mt-1 w-4 h-4 rounded border-dark-400 bg-dark-700
        checked:bg-emerald-500 checked:border-emerald-500"
    />
    <span className="text-sm text-gray-400">
      I agree to the{' '}
      <a href="#" className="text-blue-400 hover:underline">Terms of Service</a>
      {' '}and{' '}
      <a href="#" className="text-blue-400 hover:underline">Privacy Policy</a>
    </span>
  </label>
  {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
</div>
```

---

### SubmitButton

Form submit button with loading state.

**Location**: `src/components/Auth/SubmitButton.tsx`

**Props**:
```typescript
interface SubmitButtonProps {
  text: string; // "CREATE ACCOUNT" or "SIGN IN"
  loading?: boolean;
  disabled?: boolean;
}
```

**Behavior**:
- Shows spinner and loading text when loading
- Disabled when loading or disabled prop is true
- Full width with rounded pill shape

**Renders**:
```tsx
<button
  type="submit"
  disabled={loading || disabled}
  className={`w-full h-12 rounded-full text-sm font-medium uppercase tracking-wider
    ${loading || disabled
      ? 'bg-emerald-500/50 cursor-not-allowed'
      : 'bg-emerald-500 hover:bg-emerald-600'}`}
>
  {loading ? (
    <>
      <Loader2 className="animate-spin inline mr-2" size={16} />
      {text === 'CREATE ACCOUNT' ? 'Creating...' : 'Signing in...'}
    </>
  ) : (
    text
  )}
</button>
```

---

### FormToggleLink

Link to switch between Create Account and Sign In views.

**Location**: `src/components/Auth/FormToggleLink.tsx`

**Props**:
```typescript
interface FormToggleLinkProps {
  text: string;      // "Already have an account?" or "Don't have an account?"
  linkText: string;  // "Sign In" or "Create Account"
  onClick: () => void;
}
```

**Renders**:
```tsx
<p className="mt-6 text-center text-sm text-gray-400">
  {text}{' '}
  <button
    type="button"
    onClick={onClick}
    className="text-blue-400 hover:underline font-medium"
  >
    {linkText}
  </button>
</p>
```

---

## Layout Components

### Header

Application header with logo and navigation links.

**Location**: `src/components/Layout/Header.tsx`

**Props**: None

**Behavior**:
- Displays STOCKAPP logo on left
- Displays nav links on right (non-functional placeholders)

**Renders**:
```tsx
<header className="h-15 px-6 flex items-center justify-between">
  <div className="flex items-center gap-2">
    <TrendingUp className="text-emerald-500" size={24} />
    <span className="text-white font-semibold">STOCKAPP</span>
  </div>
  <nav className="flex gap-6 text-sm text-gray-400">
    <a href="#" className="hover:text-white">Market Data</a>
    <a href="#" className="hover:text-white">AI Insights</a>
    <a href="#" className="hover:text-white">Pricing</a>
  </nav>
</header>
```

---

### Footer

Application footer with legal links and system status.

**Location**: `src/components/Layout/Footer.tsx`

**Props**: None

**Renders**:
```tsx
<footer className="h-10 px-6 flex items-center justify-between text-xs text-gray-500">
  <div className="flex gap-4">
    <a href="#" className="hover:text-gray-400">Terms</a>
    <a href="#" className="hover:text-gray-400">Privacy</a>
    <a href="#" className="hover:text-gray-400">Security</a>
  </div>
  <div className="flex items-center gap-2">
    <span className="w-2 h-2 rounded-full bg-emerald-500" />
    <span>SYSTEM STATUS: OPERATIONAL</span>
  </div>
  <span>© 2024 STOCKAPP INC</span>
</footer>
```

---

## Page Components

### AuthPage

Page component that wraps AuthContainer.

**Location**: `src/pages/AuthPage.tsx`

**Behavior**:
- Checks if user is already authenticated
- Redirects to /chat if authenticated
- Otherwise renders AuthContainer

**Renders**:
```tsx
function AuthPage() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/chat" replace />;
  }

  return <AuthContainer />;
}
```

---

### ChatPage

Protected page that shows the chat interface.

**Location**: `src/pages/ChatPage.tsx`

**Behavior**:
- Checks if user is authenticated
- Redirects to /auth if not authenticated
- Otherwise renders ChatContainer

**Renders**:
```tsx
function ChatPage() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  return <ChatContainer />;
}
```

---

## Context

### AuthContext

Provides authentication state and actions to the app.

**Location**: `src/context/AuthContext.tsx`

**Value Shape**:
```typescript
interface AuthContextValue {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (email: string, password: string) => Promise<AuthResult>;
  socialAuth: (provider: 'google' | 'apple') => Promise<AuthResult>;
  signOut: () => void;
}
```

**Provider**:
```tsx
function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    isLoading: false,
  });

  // ... action implementations

  return (
    <AuthContext.Provider value={{ ...state, signIn, signUp, socialAuth, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
```

---

## Hooks

### useAuth

Hook to access auth context.

**Location**: `src/hooks/useAuth.ts`

**Returns**: `AuthContextValue`

```typescript
function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
```

---

### useFormValidation

Hook for form validation logic.

**Location**: `src/hooks/useFormValidation.ts`

**Usage**:
```typescript
const { errors, validateField, validateForm, clearErrors } = useFormValidation({
  email: validateEmail,
  password: validatePassword,
  confirmPassword: (value, form) => validateConfirmPassword(value, form.password),
});
```
