export function isValidMessageContent(content: string): boolean {
  return content.trim().length > 0;
}

export function canSendMessage(inputValue: string, isTyping: boolean): boolean {
  return isValidMessageContent(inputValue) && !isTyping;
}
