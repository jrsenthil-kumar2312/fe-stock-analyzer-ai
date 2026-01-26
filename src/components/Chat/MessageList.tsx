import { Message } from '../../types/chat';
import { MessageBubble } from './MessageBubble';
import { useAutoScroll } from '../../hooks/useAutoScroll';

interface MessageListProps {
  messages: Message[];
  className?: string;
}

export function MessageList({ messages, className = '' }: MessageListProps) {
  const scrollRef = useAutoScroll<HTMLDivElement>([messages.length]);

  return (
    <div
      className={`flex-1 overflow-y-auto px-4 py-6 ${className}`}
      role="log"
      aria-live="polite"
    >
      <div className="max-w-3xl mx-auto space-y-4">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        <div ref={scrollRef} />
      </div>
    </div>
  );
}
