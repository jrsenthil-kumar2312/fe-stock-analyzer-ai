interface TermsCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
}

export function TermsCheckbox({ checked, onChange, error }: TermsCheckboxProps) {
  return (
    <div className="mb-6">
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-1 w-4 h-4 rounded border-dark-400 bg-dark-700 accent-emerald-500"
        />
        <span className="text-sm text-gray-400">
          I agree to the{' '}
          <a href="#" className="text-blue-400 hover:underline">Terms of Service</a>
          {' '}and{' '}
          <a href="#" className="text-blue-400 hover:underline">Privacy Policy</a>
        </span>
      </label>
      {error && (
        <p className="mt-1 text-xs text-red-500 ml-7" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
