import { useState, FormEvent } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { FormInput } from './FormInput';
import { FormDivider } from './FormDivider';
import { TermsCheckbox } from './TermsCheckbox';
import { SubmitButton } from './SubmitButton';
import { FormToggleLink } from './FormToggleLink';
import { SocialLoginButtons } from './SocialLoginButtons';
import {
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  validateTerms,
} from '../../utils/authValidation';
import { FormErrors } from '../../types/auth';

interface CreateAccountFormProps {
  onToggle: () => void;
}

export function CreateAccountForm({ onToggle }: CreateAccountFormProps) {
  const { signUp, isLoading, error: contextError, clearError } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    const emailError = validateEmail(email);
    if (emailError) newErrors.email = emailError;

    const passwordError = validatePassword(password);
    if (passwordError) newErrors.password = passwordError;

    const confirmError = validateConfirmPassword(confirmPassword, password);
    if (confirmError) newErrors.confirmPassword = confirmError;

    const termsError = validateTerms(agreeToTerms);
    if (termsError) newErrors.agreeToTerms = termsError;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Clear any previous context errors
    clearError();

    const result = await signUp(email, password, confirmPassword);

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
      case 'confirmPassword':
        const confirmError = validateConfirmPassword(confirmPassword, password);
        if (confirmError) newErrors.confirmPassword = confirmError;
        else delete newErrors.confirmPassword;
        break;
    }

    setErrors(newErrors);
  };

  return (
    <div className="w-full max-w-[400px]">
      <h1 className="text-3xl font-bold text-white text-center mb-2">
        Join the Future
      </h1>
      <p className="text-gray-400 text-center mb-8">
        Unlock premium AI analysis and real-time insights.
      </p>

      <SocialLoginButtons />

      <FormDivider text="OR REGISTER WITH" />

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
          autoComplete="new-password"
        />

        <FormInput
          label="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          onBlur={() => handleBlur('confirmPassword')}
          error={errors.confirmPassword}
          placeholder="••••••••"
          autoComplete="new-password"
        />

        <TermsCheckbox
          checked={agreeToTerms}
          onChange={setAgreeToTerms}
          error={errors.agreeToTerms}
        />

        {(errors.form || contextError) && (
          <p className="mb-4 text-sm text-red-500 text-center" role="alert">
            {errors.form || contextError}
          </p>
        )}

        <SubmitButton text="CREATE ACCOUNT" loading={isLoading} />
      </form>

      <FormToggleLink
        text="Already have an account?"
        linkText="Sign In"
        onClick={onToggle}
      />
    </div>
  );
}
