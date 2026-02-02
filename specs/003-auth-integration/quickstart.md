# Quickstart: Frontend Authentication Integration

**Feature**: 003-auth-integration
**Date**: 2026-02-02

## Prerequisites

1. **Backend running**: The stock-analyzer backend must be running and accessible
2. **Node.js**: v18+ installed
3. **npm**: v9+ installed

## Setup

### 1. Configure Environment

Create a `.env` file in the project root:

```bash
# Copy the example file
cp .env.example .env

# Edit with your backend URL
echo "VITE_API_BASE_URL=http://localhost:8080" >> .env
```

### 2. Install Dependencies

```bash
npm install
```

Note: No new dependencies are required for this feature.

### 3. Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Verify Integration

### Test Email Registration

1. Open `http://localhost:5173/auth`
2. Fill in the Create Account form:
   - Email: `test@example.com`
   - Password: `password123`
   - Confirm Password: `password123`
   - Check "I agree to Terms of Service"
3. Click "CREATE ACCOUNT"
4. Expected: Redirected to `/chat` with user email displayed

### Test Email Login

1. Sign out (click Sign Out button)
2. On the auth page, click "Sign In"
3. Enter the same credentials
4. Click "SIGN IN"
5. Expected: Redirected to `/chat`

### Test Token Persistence

1. While logged in, refresh the page (F5 or Cmd+R)
2. Expected: Still authenticated, redirected to `/chat`

### Test Sign Out

1. Click "Sign Out" button
2. Expected: Redirected to `/auth`, tokens cleared

### Test Protected Routes

1. While logged out, navigate directly to `http://localhost:5173/chat`
2. Expected: Redirected to `/auth`

## Development Mode (No Backend)

To develop without a backend, enable simulated auth:

```bash
# In .env
VITE_USE_SIMULATED_AUTH=true
```

This uses the existing `simulatedAuth.ts` for mock authentication.

## API Endpoints Used

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/v1/auth/register` | POST | Create new account |
| `/api/v1/auth/login` | POST | Sign in with email/password |
| `/api/v1/auth/logout` | POST | Sign out current session |
| `/api/v1/auth/refresh` | POST | Refresh access token |
| `/api/v1/auth/profile` | GET | Get current user profile |
| `/api/v1/auth/google` | GET | Initiate Google OAuth |
| `/api/v1/auth/apple` | GET | Initiate Apple OAuth |

## Troubleshooting

### CORS Errors

If you see CORS errors in the console:

1. Verify backend CORS configuration allows `http://localhost:5173`
2. Check that `VITE_API_BASE_URL` matches the actual backend URL
3. Ensure backend is running and accessible

### Network Errors

If requests fail with network errors:

1. Check backend is running: `curl http://localhost:8080/health`
2. Verify `.env` has correct `VITE_API_BASE_URL`
3. Check browser console for detailed error messages

### Token Refresh Failures

If you're logged out unexpectedly:

1. Check backend logs for token validation errors
2. Verify system clocks are synchronized (JWT expiry)
3. Clear localStorage and try logging in again

### OAuth Not Working

For Google/Apple OAuth issues:

1. Verify OAuth credentials are configured in backend
2. Check redirect URIs match `http://localhost:5173/auth/callback/:provider`
3. Check backend logs for OAuth callback errors

## File Structure After Implementation

```text
src/
├── types/
│   ├── auth.ts          # Extended User, AuthTokens types
│   └── api.ts           # API response types
├── utils/
│   ├── api.ts           # Base API client
│   ├── authApi.ts       # Auth API functions
│   ├── tokenStorage.ts  # Token persistence
│   └── simulatedAuth.ts # Fallback for dev mode
├── context/
│   └── AuthContext.tsx  # Updated with real API calls
├── pages/
│   └── OAuthCallbackPage.tsx  # OAuth redirect handler
└── App.tsx              # Updated with OAuth callback route

.env.example             # Environment template
```

## Build for Production

```bash
# Set production API URL
VITE_API_BASE_URL=https://api.yourproduction.com npm run build

# Preview the build
npm run preview
```

## Testing Checklist

- [ ] Create account with new email
- [ ] Create account with existing email (should show error)
- [ ] Sign in with correct credentials
- [ ] Sign in with wrong password (should show error)
- [ ] Page refresh maintains login
- [ ] Sign out clears session
- [ ] Direct navigation to /chat redirects when not authenticated
- [ ] Google OAuth flow (if backend configured)
- [ ] Apple OAuth flow (if backend configured)
- [ ] Network error shows user-friendly message
