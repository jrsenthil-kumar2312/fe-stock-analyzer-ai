import { OAuthState, OAuthProvider } from '../types/auth';

/**
 * LocalStorage keys for token persistence
 */
export const STORAGE_KEYS = {
  REFRESH_TOKEN: 'stock_analyzer_refresh_token',
  TOKEN_EXPIRY: 'stock_analyzer_token_expiry',
  OAUTH_STATE: 'stock_analyzer_oauth_state',
} as const;

/**
 * Token refresh threshold (5 minutes before expiry)
 */
export const TOKEN_REFRESH_THRESHOLD_MS = 5 * 60 * 1000;

// ============================================
// Refresh Token Storage (localStorage)
// ============================================

/**
 * Get the stored refresh token
 */
export function getRefreshToken(): string | null {
  return localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
}

/**
 * Store the refresh token
 */
export function setRefreshToken(token: string): void {
  localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, token);
}

/**
 * Clear all stored tokens
 */
export function clearTokens(): void {
  localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.TOKEN_EXPIRY);
  sessionStorage.removeItem(STORAGE_KEYS.OAUTH_STATE);
}

// ============================================
// Token Expiry Storage (localStorage)
// ============================================

/**
 * Get the stored token expiry timestamp
 */
export function getTokenExpiry(): number | null {
  const expiry = localStorage.getItem(STORAGE_KEYS.TOKEN_EXPIRY);
  return expiry ? parseInt(expiry, 10) : null;
}

/**
 * Store the token expiry timestamp
 */
export function setTokenExpiry(expiresAt: number): void {
  localStorage.setItem(STORAGE_KEYS.TOKEN_EXPIRY, expiresAt.toString());
}

/**
 * Check if the token is expiring soon (within threshold)
 */
export function isTokenExpiringSoon(thresholdMs: number = TOKEN_REFRESH_THRESHOLD_MS): boolean {
  const expiry = getTokenExpiry();
  if (!expiry) return true;
  return Date.now() >= expiry - thresholdMs;
}

// ============================================
// OAuth State Storage (sessionStorage)
// ============================================

/**
 * Store OAuth state for CSRF validation
 */
export function setOAuthState(state: string, provider: OAuthProvider): void {
  const oauthState: OAuthState = {
    state,
    provider,
    timestamp: Date.now(),
  };
  sessionStorage.setItem(STORAGE_KEYS.OAUTH_STATE, JSON.stringify(oauthState));
}

/**
 * Get stored OAuth state
 */
export function getOAuthState(): OAuthState | null {
  const stored = sessionStorage.getItem(STORAGE_KEYS.OAUTH_STATE);
  if (!stored) return null;

  try {
    return JSON.parse(stored) as OAuthState;
  } catch {
    return null;
  }
}

/**
 * Clear stored OAuth state
 */
export function clearOAuthState(): void {
  sessionStorage.removeItem(STORAGE_KEYS.OAUTH_STATE);
}

/**
 * Validate OAuth state matches stored state
 */
export function validateOAuthState(receivedState: string): { valid: boolean; provider?: OAuthProvider } {
  const stored = getOAuthState();

  if (!stored) {
    return { valid: false };
  }

  // Check if state matches
  if (stored.state !== receivedState) {
    return { valid: false };
  }

  // Check if state is not too old (15 minutes max)
  const maxAge = 15 * 60 * 1000;
  if (Date.now() - stored.timestamp > maxAge) {
    clearOAuthState();
    return { valid: false };
  }

  return { valid: true, provider: stored.provider };
}
