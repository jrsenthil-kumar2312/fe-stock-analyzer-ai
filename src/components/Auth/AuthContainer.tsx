import { useState } from 'react';
import { Header } from '../Layout/Header';
import { Footer } from '../Layout/Footer';
import { CreateAccountForm } from './CreateAccountForm';
import { SignInForm } from './SignInForm';

type AuthMode = 'createAccount' | 'signIn';

export function AuthContainer() {
  const [mode, setMode] = useState<AuthMode>('createAccount');

  return (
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
  );
}
