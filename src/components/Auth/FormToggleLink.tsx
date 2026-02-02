interface FormToggleLinkProps {
  text: string;
  linkText: string;
  onClick: () => void;
}

export function FormToggleLink({ text, linkText, onClick }: FormToggleLinkProps) {
  return (
    <p className="mt-6 text-center text-sm text-gray-400">
      {text}{' '}
      <button
        type="button"
        onClick={onClick}
        className="text-blue-400 hover:underline font-medium"
      >
        {linkText}
      </button>
    </p>
  );
}
