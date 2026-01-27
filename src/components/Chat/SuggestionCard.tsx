import { Suggestion } from '../../types/chat';

interface SuggestionCardProps {
  suggestion: Suggestion;
  onClick: (prompt: string) => void;
  className?: string;
}

export function SuggestionCard({
  suggestion,
  onClick,
  className = '',
}: SuggestionCardProps) {
  return (
    <button
      onClick={() => onClick(suggestion.prompt)}
      className={`bg-dark-800 border border-dark-500 rounded-lg p-4 cursor-pointer hover:border-dark-400 hover:bg-dark-700 transition-colors text-left ${className}`}
    >
      <span className="text-xs text-gray-500 uppercase tracking-wide">
        {suggestion.category}
      </span>
      <p className="text-white text-sm mt-2">{suggestion.prompt}</p>
    </button>
  );
}
