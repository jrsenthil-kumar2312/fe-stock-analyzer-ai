import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ChatContainer } from '../components/Chat';
import { LogOut } from 'lucide-react';

export function ChatPage() {
  const { isAuthenticated, isInitializing, user, signOut } = useAuth();

  // Show loading while checking auth state
  if (isInitializing) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <div className="relative">
      {/* Sign Out button in top-right corner */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-3">
        {user && (
          <span className="text-sm text-gray-400">{user.email}</span>
        )}
        <button
          onClick={signOut}
          className="flex items-center gap-2 px-3 py-2 text-sm text-gray-400 hover:text-white bg-dark-700 hover:bg-dark-600 rounded-lg transition-colors"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
      <ChatContainer />
    </div>
  );
}
