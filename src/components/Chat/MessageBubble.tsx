import { Bot } from 'lucide-react';
import { Message } from '../../types/chat';

interface MessageBubbleProps {
  message: Message;
  className?: string;
}

export function MessageBubble({ message, className = '' }: MessageBubbleProps) {
  const isUser = message.sender === 'user';

  if (isUser) {
    return (
      <div className={`flex justify-end mb-4 ${className}`}>
        <div className="bg-white text-black rounded-2xl rounded-br-md px-4 py-2 max-w-md">
          <p className="text-sm">{message.content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex justify-start mb-4 ${className}`}>
      <div className="w-8 h-8 bg-dark-700 rounded-full flex-shrink-0 mr-3 flex items-center justify-center">
        <Bot className="w-4 h-4 text-white" />
      </div>
      <div className="bg-dark-700 text-white rounded-2xl rounded-bl-md px-4 py-2 max-w-lg">
        <p className="text-sm">{message.content}</p>
      </div>
    </div>
  );
}
