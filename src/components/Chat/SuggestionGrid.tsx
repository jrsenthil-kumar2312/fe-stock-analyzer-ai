import { Suggestion } from '../../types/chat';
import { SuggestionCard } from './SuggestionCard';

interface SuggestionGridProps {
  suggestions: Suggestion[];
  onSelect: (prompt: string) => void;
  className?: string;
}

export function SuggestionGrid({
  suggestions,
  onSelect,
  className = '',
}: SuggestionGridProps) {
  return (
    <div className={`grid grid-cols-2 gap-4 mt-8 max-w-2xl mx-auto px-4 ${className}`}>
      {suggestions.map((suggestion) => (
        <SuggestionCard
          key={suggestion.id}
          suggestion={suggestion}
          onClick={onSelect}
        />
      ))}
    </div>
  );
}
