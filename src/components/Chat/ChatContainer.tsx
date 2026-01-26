import { useChat } from '../../hooks/useChat';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { TypingIndicator } from './TypingIndicator';
import { WelcomeSection } from './WelcomeSection';
import { SuggestionGrid } from './SuggestionGrid';
import { SUGGESTIONS } from '../../utils/suggestions';

interface ChatContainerProps {
  className?: string;
}

export function ChatContainer({ className = '' }: ChatContainerProps) {
  const {
    messages,
    isTyping,
    inputValue,
    hasMessages,
    sendMessage,
    setInputValue,
  } = useChat();

  const handleSend = () => {
    sendMessage();
  };

  const handleSuggestionSelect = (prompt: string) => {
    sendMessage(prompt);
  };

  return (
    <div className={`h-screen bg-dark-900 flex flex-col ${className}`}>
      {hasMessages ? (
        <>
          <MessageList messages={messages} />
          {isTyping && <TypingIndicator />}
        </>
      ) : (
        <div className="flex-1 flex flex-col justify-center">
          <WelcomeSection />
          <SuggestionGrid
            suggestions={SUGGESTIONS}
            onSelect={handleSuggestionSelect}
          />
        </div>
      )}
      <MessageInput
        value={inputValue}
        onChange={setInputValue}
        onSend={handleSend}
        disabled={isTyping}
      />
    </div>
  );
}
