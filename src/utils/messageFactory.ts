import { Message, MessageSender } from '../types/chat';

export function createMessage(
  content: string,
  sender: MessageSender
): Message {
  return {
    id: crypto.randomUUID(),
    content: content.trim(),
    sender,
    timestamp: new Date(),
  };
}

export function createUserMessage(content: string): Message {
  return createMessage(content, 'user');
}

export function createAssistantMessage(content: string): Message {
  return createMessage(content, 'assistant');
}
