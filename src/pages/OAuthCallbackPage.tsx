import { useEffect, useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import * as authApi from '../utils/authApi';
import * as tokenStorage from '../utils/tokenStorage';
import { OAuthProvider, AuthTokens } from '../types/auth';

export function OAuthCallbackPage() {
  const { provider } = useParams<{ provider: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { handleOAuthSuccess } = useAuth();

  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(true);

  useEffect(() => {
    const processCallback = async () => {
      // Extract code and state from URL
      const code = searchParams.get('code');
      const state = searchParams.get('state');
      const errorParam = searchParams.get('error');

      // Check for OAuth error
      if (errorParam) {
        setError('Authentication was cancelled or failed. Please try again.');
        setIsProcessing(false);
        return;
      }

      // Validate required params
      if (!code || !state) {
        setError('Invalid callback parameters. Please try again.');
        setIsProcessing(false);
        return;
      }

      // Validate state matches stored state
      const validation = tokenStorage.validateOAuthState(state);
      if (!validation.valid) {
        setError('Invalid or expired authentication state. Please try again.');
        setIsProcessing(false);
        return;
      }

      // Validate provider matches
      if (validation.provider !== provider) {
        setError('Provider mismatch. Please try again.');
        setIsProcessing(false);
        return;
      }

      try {
        // Exchange code for tokens
        const result = await authApi.handleOAuthCallback(
          provider as OAuthProvider,
          code,
          state
        );

        if (!result.success || !result.user) {
          setError(result.error || 'Authentication failed. Please try again.');
          setIsProcessing(false);
          return;
        }

        // Get tokens from storage (they were stored by handleOAuthCallback)
        const refreshToken = tokenStorage.getRefreshToken();
        const expiresAt = tokenStorage.getTokenExpiry();

        if (!refreshToken || !expiresAt) {
          setError('Failed to store authentication tokens. Please try again.');
          setIsProcessing(false);
          return;
        }

        // Create tokens object for context
        const tokens: AuthTokens = {
          accessToken: '', // Already set in api.ts
          refreshToken,
          expiresAt,
          tokenType: 'Bearer',
        };

        // Update auth context
        handleOAuthSuccess(tokens, result.user);

        // Clear OAuth state
        tokenStorage.clearOAuthState();

        // Redirect to chat
        navigate('/chat', { replace: true });
      } catch (err) {
        setError('An unexpected error occurred. Please try again.');
        setIsProcessing(false);
      }
    };

    processCallback();
  }, [provider, searchParams, navigate, handleOAuthSuccess]);

  if (isProcessing) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Completing sign in...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="text-red-500 text-5xl mb-4">!</div>
          <h1 className="text-2xl font-bold text-white mb-2">Authentication Failed</h1>
          <p className="text-gray-400 mb-6">{error}</p>
          <button
            onClick={() => navigate('/auth', { replace: true })}
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-colors"
          >
            Back to Sign In
          </button>
        </div>
      </div>
    );
  }

  return null;
}
