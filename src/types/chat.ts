export type MessageSender = 'user' | 'assistant';

export interface Message {
  id: string;
  content: string;
  sender: MessageSender;
  timestamp: Date;
}

export interface Suggestion {
  id: string;
  category: string;
  prompt: string;
}

export interface ChatState {
  messages: Message[];
  isTyping: boolean;
  inputValue: string;
}

export interface DerivedChatState {
  hasMessages: boolean;
  canSend: boolean;
}

export interface ChatActions {
  sendMessage: (content?: string) => void;
  setInputValue: (value: string) => void;
}

export type UseChat = ChatState & DerivedChatState & ChatActions;
