import { apiClient, setAccessToken, extractErrorMessage } from './api';
import {
  setRefreshToken,
  setTokenExpiry,
  clearTokens,
  getRefreshToken,
} from './tokenStorage';
import {
  AuthApiResponse,
  TokenRefreshApiResponse,
  OAuthInitApiResponse,
  ProfileApiResponse,
  ApiUser,
  isApiError,
} from '../types/api';
import { User, AuthMethod, AuthResult } from '../types/auth';

// ============================================
// User Transformation
// ============================================

/**
 * Transform backend API user to frontend User model
 */
export function transformUser(apiUser: ApiUser, authMethod: AuthMethod = 'email'): User {
  return {
    id: apiUser.id,
    email: apiUser.email,
    username: apiUser.username,
    firstName: apiUser.first_name,
    lastName: apiUser.last_name,
    timezone: apiUser.timezone,
    isActive: apiUser.is_active,
    createdAt: new Date(apiUser.created_at),
    updatedAt: new Date(apiUser.updated_at),
    authMethod,
  };
}

/**
 * Store tokens from auth response
 */
function storeTokens(response: AuthApiResponse | TokenRefreshApiResponse): void {
  setAccessToken(response.access_token);

  if ('refresh_token' in response) {
    setRefreshToken(response.refresh_token);
  }

  const expiresAt = Date.now() + response.expires_in * 1000;
  setTokenExpiry(expiresAt);
}

// ============================================
// Auth API Functions
// ============================================

/**
 * Register a new user with email and password
 */
export async function register(
  email: string,
  password: string,
  confirmPassword: string
): Promise<AuthResult> {
  const result = await apiClient<AuthApiResponse>('/api/v1/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      email,
      password,
      confirm_password: confirmPassword,
    }),
  });

  if (isApiError(result)) {
    return {
      success: false,
      error: extractErrorMessage(result),
    };
  }

  // Store tokens
  storeTokens(result.data);

  // Transform and return user
  const user = transformUser(result.data.user, 'email');

  return {
    success: true,
    user,
  };
}

/**
 * Login with email and password
 */
export async function login(email: string, password: string): Promise<AuthResult> {
  const result = await apiClient<AuthApiResponse>('/api/v1/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email,
      password,
    }),
  });

  if (isApiError(result)) {
    return {
      success: false,
      error: extractErrorMessage(result),
    };
  }

  // Store tokens
  storeTokens(result.data);

  // Transform and return user
  const user = transformUser(result.data.user, 'email');

  return {
    success: true,
    user,
  };
}

/**
 * Logout current session
 */
export async function logout(): Promise<void> {
  try {
    await apiClient('/api/v1/auth/logout', {
      method: 'POST',
    });
  } catch {
    // Ignore logout errors - we'll clear tokens anyway
  }

  // Clear all tokens
  setAccessToken(null);
  clearTokens();
}

/**
 * Refresh the access token using stored refresh token
 */
export async function refreshToken(): Promise<AuthResult> {
  const storedRefreshToken = getRefreshToken();

  if (!storedRefreshToken) {
    return {
      success: false,
      error: 'No refresh token available',
    };
  }

  const result = await apiClient<TokenRefreshApiResponse>('/api/v1/auth/refresh', {
    method: 'POST',
    body: JSON.stringify({
      refresh_token: storedRefreshToken,
    }),
  });

  if (isApiError(result)) {
    // Clear tokens on refresh failure
    setAccessToken(null);
    clearTokens();

    return {
      success: false,
      error: extractErrorMessage(result),
    };
  }

  // Store new tokens
  storeTokens(result.data);

  return {
    success: true,
  };
}

/**
 * Get current user profile
 */
export async function getProfile(): Promise<AuthResult> {
  const result = await apiClient<ProfileApiResponse>('/api/v1/auth/profile', {
    method: 'GET',
  });

  if (isApiError(result)) {
    return {
      success: false,
      error: extractErrorMessage(result),
    };
  }

  // Determine auth method from oauth_providers
  let authMethod: AuthMethod = 'email';
  if (result.data.oauth_providers.includes('google')) {
    authMethod = 'google';
  } else if (result.data.oauth_providers.includes('apple')) {
    authMethod = 'apple';
  }

  const user = transformUser(result.data.user, authMethod);

  return {
    success: true,
    user,
  };
}

// ============================================
// OAuth API Functions
// ============================================

/**
 * Initiate OAuth flow for a provider
 */
export async function initiateOAuth(
  provider: 'google' | 'apple'
): Promise<{ success: boolean; authorizeUrl?: string; state?: string; error?: string }> {
  const result = await apiClient<OAuthInitApiResponse>(`/api/v1/auth/${provider}`, {
    method: 'GET',
  });

  if (isApiError(result)) {
    return {
      success: false,
      error: extractErrorMessage(result),
    };
  }

  return {
    success: true,
    authorizeUrl: result.data.authorize_url,
    state: result.data.state,
  };
}

/**
 * Handle OAuth callback - exchange code for tokens
 */
export async function handleOAuthCallback(
  provider: 'google' | 'apple',
  code: string,
  state: string
): Promise<AuthResult> {
  // For Apple, the callback is POST with form data
  // For Google, it's a GET with query params that the backend handles
  // We just need to tell the backend about the code

  const endpoint =
    provider === 'apple'
      ? `/api/v1/auth/${provider}/callback`
      : `/api/v1/auth/${provider}/callback?code=${encodeURIComponent(code)}&state=${encodeURIComponent(state)}`;

  const options: RequestInit =
    provider === 'apple'
      ? {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            code,
            state,
          }).toString(),
        }
      : {
          method: 'GET',
        };

  const result = await apiClient<AuthApiResponse>(endpoint, options);

  if (isApiError(result)) {
    return {
      success: false,
      error: extractErrorMessage(result),
    };
  }

  // Store tokens
  storeTokens(result.data);

  // Transform and return user
  const user = transformUser(result.data.user, provider);

  return {
    success: true,
    user,
  };
}
