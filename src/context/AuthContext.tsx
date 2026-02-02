import { createContext, useState, useContext, useEffect, useRef, useCallback, ReactNode } from 'react';
import { AuthState, AuthResult, User, OAuthProvider, AuthTokens } from '../types/auth';
import * as authApi from '../utils/authApi';
import * as tokenStorage from '../utils/tokenStorage';
import { setAccessToken } from '../utils/api';
import { simulateSignIn, simulateSignUp, simulateSocialAuth } from '../utils/simulatedAuth';

// Check if we should use simulated auth (for development without backend)
const USE_SIMULATED_AUTH = import.meta.env.VITE_USE_SIMULATED_AUTH === 'true';

interface AuthContextValue extends AuthState {
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (email: string, password: string, confirmPassword: string) => Promise<AuthResult>;
  socialAuth: (provider: OAuthProvider) => Promise<void>;
  signOut: () => Promise<void>;
  handleOAuthSuccess: (tokens: AuthTokens, user: User) => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    isLoading: false,
    isInitializing: true,
    error: null,
  });

  const refreshTimerRef = useRef<number | null>(null);

  // ============================================
  // State Helpers
  // ============================================

  const setLoading = (isLoading: boolean) => setState(s => ({ ...s, isLoading, error: null }));

  const setError = (error: string) => setState(s => ({ ...s, error, isLoading: false }));

  const clearError = () => setState(s => ({ ...s, error: null }));

  const setAuthenticated = (user: User) => setState({
    isAuthenticated: true,
    user,
    isLoading: false,
    isInitializing: false,
    error: null,
  });

  const setUnauthenticated = () => {
    setState({
      isAuthenticated: false,
      user: null,
      isLoading: false,
      isInitializing: false,
      error: null,
    });
  };

  // ============================================
  // Token Refresh Scheduling
  // ============================================

  const clearRefreshTimer = useCallback(() => {
    if (refreshTimerRef.current) {
      clearTimeout(refreshTimerRef.current);
      refreshTimerRef.current = null;
    }
  }, []);

  const scheduleTokenRefresh = useCallback(() => {
    clearRefreshTimer();

    const expiry = tokenStorage.getTokenExpiry();
    if (!expiry) return;

    // Refresh 5 minutes before expiry
    const refreshIn = expiry - Date.now() - tokenStorage.TOKEN_REFRESH_THRESHOLD_MS;

    if (refreshIn <= 0) {
      // Token is already expired or about to expire, refresh now
      performTokenRefresh();
      return;
    }

    refreshTimerRef.current = window.setTimeout(() => {
      performTokenRefresh();
    }, refreshIn);
  }, [clearRefreshTimer]);

  const performTokenRefresh = async () => {
    if (USE_SIMULATED_AUTH) return;

    const result = await authApi.refreshToken();

    if (result.success) {
      // Schedule next refresh
      scheduleTokenRefresh();
    } else {
      // Refresh failed, clear auth state
      setUnauthenticated();
    }
  };

  // ============================================
  // Auth Initialization
  // ============================================

  const initializeAuth = useCallback(async () => {
    if (USE_SIMULATED_AUTH) {
      setState(s => ({ ...s, isInitializing: false }));
      return;
    }

    const storedRefreshToken = tokenStorage.getRefreshToken();

    if (!storedRefreshToken) {
      setState(s => ({ ...s, isInitializing: false }));
      return;
    }

    // Try to refresh the token
    const refreshResult = await authApi.refreshToken();

    if (!refreshResult.success) {
      setState(s => ({ ...s, isInitializing: false }));
      return;
    }

    // Get user profile
    const profileResult = await authApi.getProfile();

    if (profileResult.success && profileResult.user) {
      setAuthenticated(profileResult.user);
      scheduleTokenRefresh();
    } else {
      // Profile fetch failed, clear tokens
      setAccessToken(null);
      tokenStorage.clearTokens();
      setState(s => ({ ...s, isInitializing: false }));
    }
  }, [scheduleTokenRefresh]);

  // Initialize on mount
  useEffect(() => {
    initializeAuth();

    return () => {
      clearRefreshTimer();
    };
  }, [initializeAuth, clearRefreshTimer]);

  // ============================================
  // Multi-Tab Sync
  // ============================================

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === tokenStorage.STORAGE_KEYS.REFRESH_TOKEN && e.newValue === null) {
        // Another tab signed out
        setAccessToken(null);
        clearRefreshTimer();
        setUnauthenticated();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [clearRefreshTimer]);

  // ============================================
  // Auth Methods
  // ============================================

  const signIn = async (email: string, password: string): Promise<AuthResult> => {
    setLoading(true);

    if (USE_SIMULATED_AUTH) {
      const result = await simulateSignIn(email, password);
      if (result.success && result.user) {
        // Transform simulated user to match new User type
        const user: User = {
          id: 0,
          email: result.user.email,
          username: result.user.email.split('@')[0],
          firstName: null,
          lastName: null,
          timezone: 'UTC',
          isActive: true,
          createdAt: result.user.createdAt,
          updatedAt: result.user.createdAt,
          authMethod: result.user.authMethod,
        };
        setAuthenticated(user);
        return { success: true, user };
      } else {
        setError(result.error || 'Sign in failed');
        return result;
      }
    }

    const result = await authApi.login(email, password);

    if (result.success && result.user) {
      setAuthenticated(result.user);
      scheduleTokenRefresh();
    } else {
      setError(result.error || 'Sign in failed');
    }

    return result;
  };

  const signUp = async (email: string, password: string, confirmPassword: string): Promise<AuthResult> => {
    setLoading(true);

    if (USE_SIMULATED_AUTH) {
      const result = await simulateSignUp(email, password);
      if (result.success && result.user) {
        // Transform simulated user to match new User type
        const user: User = {
          id: 0,
          email: result.user.email,
          username: result.user.email.split('@')[0],
          firstName: null,
          lastName: null,
          timezone: 'UTC',
          isActive: true,
          createdAt: result.user.createdAt,
          updatedAt: result.user.createdAt,
          authMethod: result.user.authMethod,
        };
        setAuthenticated(user);
        return { success: true, user };
      } else {
        setError(result.error || 'Sign up failed');
        return result;
      }
    }

    const result = await authApi.register(email, password, confirmPassword);

    if (result.success && result.user) {
      setAuthenticated(result.user);
      scheduleTokenRefresh();
    } else {
      setError(result.error || 'Sign up failed');
    }

    return result;
  };

  const socialAuth = async (provider: OAuthProvider): Promise<void> => {
    setLoading(true);

    if (USE_SIMULATED_AUTH) {
      const result = await simulateSocialAuth(provider);
      if (result.success && result.user) {
        // Transform simulated user to match new User type
        const user: User = {
          id: 0,
          email: result.user.email,
          username: result.user.email.split('@')[0],
          firstName: null,
          lastName: null,
          timezone: 'UTC',
          isActive: true,
          createdAt: result.user.createdAt,
          updatedAt: result.user.createdAt,
          authMethod: result.user.authMethod,
        };
        setAuthenticated(user);
      } else {
        setError(result.error || 'Social auth failed');
      }
      return;
    }

    // Initiate OAuth flow
    const result = await authApi.initiateOAuth(provider);

    if (!result.success || !result.authorizeUrl || !result.state) {
      setError(result.error || 'Failed to initiate OAuth');
      return;
    }

    // Store state for CSRF validation
    tokenStorage.setOAuthState(result.state, provider);

    // Redirect to provider
    window.location.href = result.authorizeUrl;
  };

  const handleOAuthSuccess = (tokens: AuthTokens, user: User) => {
    // Store tokens
    setAccessToken(tokens.accessToken);
    tokenStorage.setRefreshToken(tokens.refreshToken);
    tokenStorage.setTokenExpiry(tokens.expiresAt);

    // Clear OAuth state
    tokenStorage.clearOAuthState();

    // Set authenticated
    setAuthenticated(user);
    scheduleTokenRefresh();
  };

  const signOut = async (): Promise<void> => {
    clearRefreshTimer();

    if (!USE_SIMULATED_AUTH) {
      await authApi.logout();
    }

    setAccessToken(null);
    tokenStorage.clearTokens();
    setUnauthenticated();
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        signIn,
        signUp,
        socialAuth,
        signOut,
        handleOAuthSuccess,
        clearError,
      }}
    >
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
