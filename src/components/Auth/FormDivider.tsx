interface FormDividerProps {
  text: string;
}

export function FormDivider({ text }: FormDividerProps) {
  return (
    <div className="flex items-center gap-4 my-6">
      <div className="flex-1 h-px bg-dark-500" />
      <span className="text-xs text-gray-500 uppercase tracking-wider">{text}</span>
      <div className="flex-1 h-px bg-dark-500" />
    </div>
  );
}
