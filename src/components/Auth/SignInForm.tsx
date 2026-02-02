import { useState, FormEvent } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { FormInput } from './FormInput';
import { FormDivider } from './FormDivider';
import { SubmitButton } from './SubmitButton';
import { FormToggleLink } from './FormToggleLink';
import { SocialLoginButtons } from './SocialLoginButtons';
import { validateEmail, validatePassword } from '../../utils/authValidation';
import { FormErrors } from '../../types/auth';

interface SignInFormProps {
  onToggle: () => void;
}

export function SignInForm({ onToggle }: SignInFormProps) {
  const { signIn, isLoading, error: contextError, clearError } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    const emailError = validateEmail(email);
    if (emailError) newErrors.email = emailError;

    const passwordError = validatePassword(password);
    if (passwordError) newErrors.password = passwordError;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Clear any previous context errors
    clearError();

    const result = await signIn(email, password);

    if (!result.success) {
      setErrors({ form: result.error });
    }
  };

  const handleBlur = (field: keyof FormErrors) => {
    const newErrors = { ...errors };

    switch (field) {
      case 'email':
        const emailError = validateEmail(email);
        if (emailError) newErrors.email = emailError;
        else delete newErrors.email;
        break;
      case 'password':
        const passwordError = validatePassword(password);
        if (passwordError) newErrors.password = passwordError;
        else delete newErrors.password;
        break;
    }

    setErrors(newErrors);
  };

  return (
    <div className="w-full max-w-[400px]">
      <h1 className="text-3xl font-bold text-white text-center mb-2">
        Welcome Back
      </h1>
      <p className="text-gray-400 text-center mb-8">
        Sign in to access your account
      </p>

      <SocialLoginButtons />

      <FormDivider text="OR SIGN IN WITH" />

      <form onSubmit={handleSubmit}>
        <FormInput
          label="Email Address"
          type="email"
          value={email}
          onChange={setEmail}
          onBlur={() => handleBlur('email')}
          error={errors.email}
          placeholder="name@company.com"
          autoComplete="email"
        />

        <FormInput
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          onBlur={() => handleBlur('password')}
          error={errors.password}
          placeholder="••••••••"
          autoComplete="current-password"
        />

        {(errors.form || contextError) && (
          <p className="mb-4 text-sm text-red-500 text-center" role="alert">
            {errors.form || contextError}
          </p>
        )}

        <SubmitButton text="SIGN IN" loading={isLoading} />
      </form>

      <FormToggleLink
        text="Don't have an account?"
        linkText="Create Account"
        onClick={onToggle}
      />
    </div>
  );
}
