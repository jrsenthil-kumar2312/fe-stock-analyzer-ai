import { useState, useCallback } from 'react';
import { Message, UseChat } from '../types/chat';
import { createUserMessage, createAssistantMessage } from '../utils/messageFactory';
import { isValidMessageContent } from '../utils/validation';
import { getRandomResponse } from '../utils/simulatedResponses';

export function useChat(): UseChat {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const hasMessages = messages.length > 0;
  const canSend = isValidMessageContent(inputValue) && !isTyping;

  const sendMessage = useCallback((content?: string) => {
    const messageContent = content ?? inputValue;

    if (!isValidMessageContent(messageContent)) {
      return;
    }

    // Add user message
    const userMessage = createUserMessage(messageContent);
    setMessages(prev => [...prev, userMessage]);

    // Clear input
    setInputValue('');

    // Show typing indicator
    setIsTyping(true);

    // Simulate response delay (1-2 seconds)
    const delay = 1000 + Math.random() * 1000;
    setTimeout(() => {
      const assistantMessage = createAssistantMessage(getRandomResponse());
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, delay);
  }, [inputValue]);

  return {
    messages,
    isTyping,
    inputValue,
    hasMessages,
    canSend,
    sendMessage,
    setInputValue,
  };
}
