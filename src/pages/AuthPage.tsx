import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { AuthContainer } from '../components/Auth';

export function AuthPage() {
  const { isAuthenticated, isInitializing } = useAuth();

  // Show loading while checking auth state
  if (isInitializing) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/chat" replace />;
  }

  return <AuthContainer />;
}
