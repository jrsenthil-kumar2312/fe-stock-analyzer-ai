import { Send } from 'lucide-react';
import { useRef, useEffect } from 'react';

interface MessageInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
  className?: string;
}

export function MessageInput({
  value,
  onChange,
  onSend,
  disabled = false,
  className = '',
}: MessageInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const canSend = value.trim().length > 0 && !disabled;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && canSend) {
      e.preventDefault();
      onSend();
    }
  };

  const handleSend = () => {
    if (canSend) {
      onSend();
      // Keep focus on input after send
      inputRef.current?.focus();
    }
  };

  // Maintain focus after re-render
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className={`mt-auto p-4 ${className}`}>
      <div className="bg-dark-700 border border-dark-400 rounded-xl px-4 py-3 flex items-center max-w-3xl mx-auto">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask StockApp AI about $AAPL, market sentiment, or earnings..."
          className="bg-transparent text-white placeholder-gray-500 w-full outline-none text-sm"
          aria-label="Type your message"
          disabled={disabled}
        />
        <button
          onClick={handleSend}
          disabled={!canSend}
          className="ml-2 text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label="Send message"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
