interface FormInputProps {
  label: string;
  type: 'email' | 'password' | 'text';
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
}

export function FormInput({
  label,
  type,
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  autoComplete,
}: FormInputProps) {
  const inputId = label.toLowerCase().replace(/\s+/g, '-');
  const errorId = `${inputId}-error`;

  return (
    <div className="mb-4">
      <label
        htmlFor={inputId}
        className="block text-xs text-gray-400 uppercase tracking-wider mb-2 font-medium"
      >
        {label}
      </label>
      <input
        id={inputId}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`w-full h-11 px-4 bg-dark-700 border rounded-lg text-white placeholder-gray-500
          ${error ? 'border-red-500' : 'border-dark-500'}
          focus:border-blue-500 focus:outline-none transition-colors`}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
      />
      {error && (
        <p id={errorId} className="mt-1 text-xs text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
