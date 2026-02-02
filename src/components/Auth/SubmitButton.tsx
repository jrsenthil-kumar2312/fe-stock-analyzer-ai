import { Loader2 } from 'lucide-react';

interface SubmitButtonProps {
  text: string;
  loading?: boolean;
  disabled?: boolean;
}

export function SubmitButton({ text, loading, disabled }: SubmitButtonProps) {
  const isDisabled = loading || disabled;
  const loadingText = text === 'CREATE ACCOUNT' ? 'Creating...' : 'Signing in...';

  return (
    <button
      type="submit"
      disabled={isDisabled}
      className={`w-full h-12 rounded-full text-sm font-medium uppercase tracking-wider text-white transition-colors
        ${isDisabled
          ? 'bg-emerald-500/50 cursor-not-allowed'
          : 'bg-emerald-500 hover:bg-emerald-600'}`}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2">
          <Loader2 className="animate-spin" size={16} />
          {loadingText}
        </span>
      ) : (
        text
      )}
    </button>
  );
}
