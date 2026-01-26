# Component Contracts: Basic Chat Interface

**Feature**: 001-basic-chat-interface
**Date**: 2026-01-24
**Updated**: 2026-01-25

## Overview

This document defines the props interfaces and behavioral contracts for all React components in the chat feature, aligned with the UI design specification.

---

## ChatContainer

**Purpose**: Main chat wrapper that orchestrates child components, manages state, and toggles between welcome and conversation views.

### Props

```typescript
interface ChatContainerProps {
  className?: string;  // Optional additional CSS classes
}
```

### Behavior Contract

| Input | Action | Output |
|-------|--------|--------|
| Render (no messages) | Initialize useChat hook | Display WelcomeSection + SuggestionGrid + MessageInput |
| Render (has messages) | Read messages from hook | Display MessageList + (TypingIndicator if typing) + MessageInput |
| Child sends message | Call sendMessage from hook | Message appears in list, typing indicator shows |
| Suggestion clicked | Call sendMessage with prompt | Welcome replaced by conversation |
| Response received | Add to messages | New message appears, auto-scroll triggers |

### Visual Structure

```
<div class="h-screen bg-dark-900 flex flex-col">
  {messages.length === 0 ? (
    <WelcomeSection />
    <SuggestionGrid onSelect={sendMessage} />
  ) : (
    <MessageList messages={messages} />
    {isTyping && <TypingIndicator />}
  )}
  <MessageInput ... />
</div>
```

---

## WelcomeSection

**Purpose**: Display AI avatar, greeting heading, and descriptive subtitle when no messages exist.

### Props

```typescript
interface WelcomeSectionProps {
  className?: string;
}
```

### Behavior Contract

| Input | Action | Output |
|-------|--------|--------|
| Render | Display static content | AI avatar, heading, subtitle centered |

### Visual Specifications

| Element | Tailwind Classes |
|---------|------------------|
| Container | `flex flex-col items-center text-center pt-16` |
| Avatar | `w-10 h-10 bg-dark-700 rounded-full flex items-center justify-center` |
| Avatar Icon | `w-5 h-5 text-white` (Lucide Bot) |
| Heading | `text-2xl font-semibold text-white mt-4` |
| Subtitle | `text-gray-400 text-base mt-2 max-w-xl` |

### Content

- Heading: "How can I assist your portfolio today?"
- Subtitle: "I have real-time access to global markets, earnings transcripts, and analyst sentiments. Ask me anything about specific tickers or macro trends."

---

## SuggestionCard

**Purpose**: Individual clickable suggestion prompt card.

### Props

```typescript
interface SuggestionCardProps {
  suggestion: Suggestion;
  onClick: (prompt: string) => void;
  className?: string;
}
```

### Behavior Contract

| Input | Action | Output |
|-------|--------|--------|
| Render | Display category and prompt | Card with label and text |
| Click | Call onClick(suggestion.prompt) | Parent handles message send |
| Hover | Apply hover styles | Border and background change |

### Visual Specifications

| Element | Tailwind Classes |
|---------|------------------|
| Card | `bg-dark-800 border border-dark-500 rounded-lg p-4 cursor-pointer` |
| Card Hover | `hover:border-dark-400 hover:bg-dark-700 transition-colors` |
| Category | `text-xs text-gray-500 uppercase tracking-wide` |
| Prompt | `text-white text-sm mt-2` |

---

## SuggestionGrid

**Purpose**: 2x2 grid layout for suggestion cards.

### Props

```typescript
interface SuggestionGridProps {
  suggestions: Suggestion[];
  onSelect: (prompt: string) => void;
  className?: string;
}
```

### Behavior Contract

| Input | Action | Output |
|-------|--------|--------|
| Render | Map suggestions to SuggestionCard | 2x2 grid of cards |
| Card clicked | Propagate to onSelect | Parent receives prompt string |

### Visual Specifications

| Element | Tailwind Classes |
|---------|------------------|
| Grid | `grid grid-cols-2 gap-4 mt-8 max-w-2xl mx-auto px-4` |

---

## MessageList

**Purpose**: Scrollable container displaying conversation history.

### Props

```typescript
interface MessageListProps {
  messages: Message[];
  className?: string;
}
```

### Behavior Contract

| Input | Action | Output |
|-------|--------|--------|
| messages array | Map to MessageBubble components | Renders all messages in order |
| New message added | Auto-scroll to bottom | Latest message visible |
| Empty messages | Return null (handled by parent) | Nothing rendered |

### Visual Specifications

| Element | Tailwind Classes |
|---------|------------------|
| Container | `flex-1 overflow-y-auto px-4 py-6` |
| Inner | `max-w-3xl mx-auto space-y-4` |

### Accessibility

- `role="log"` for screen reader announcement of new messages
- `aria-live="polite"` for dynamic content updates

---

## MessageBubble

**Purpose**: Individual message display with sender-specific styling per UI design.

### Props

```typescript
interface MessageBubbleProps {
  message: Message;
  className?: string;
}
```

### Behavior Contract

| Input | Action | Output |
|-------|--------|--------|
| sender='user' | Apply user styles | Right-aligned, white background, black text |
| sender='assistant' | Apply assistant styles | Left-aligned, dark background, white text, avatar |
| content | Display text | Wrapped text with proper spacing |

### Visual Specifications

**User Message**:
| Element | Tailwind Classes |
|---------|------------------|
| Row | `flex justify-end mb-4` |
| Bubble | `bg-white text-black rounded-2xl rounded-br-md px-4 py-2 max-w-md` |
| Text | `text-sm` |

**Assistant Message**:
| Element | Tailwind Classes |
|---------|------------------|
| Row | `flex justify-start mb-4` |
| Avatar | `w-8 h-8 bg-dark-700 rounded-full flex-shrink-0 mr-3 flex items-center justify-center` |
| Bubble | `bg-dark-700 text-white rounded-2xl rounded-bl-md px-4 py-2 max-w-lg` |
| Text | `text-sm` |

---

## MessageInput

**Purpose**: Text input field with send button for composing messages.

### Props

```typescript
interface MessageInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
  className?: string;
}
```

### Behavior Contract

| Input | Action | Output |
|-------|--------|--------|
| User types | Call onChange with new value | Input updates |
| Click send button | Call onSend if valid | Message sent, input cleared |
| Press Enter key | Call onSend if valid | Message sent, input cleared |
| Empty/whitespace input | Disable send button | Button visually muted |
| disabled=true | Prevent all interaction | Input and button disabled |

### Visual Specifications

| Element | Tailwind Classes |
|---------|------------------|
| Container | `mt-auto p-4` |
| Input Wrapper | `bg-dark-700 border border-dark-400 rounded-xl px-4 py-3 flex items-center max-w-3xl mx-auto` |
| Input | `bg-transparent text-white placeholder-gray-500 w-full outline-none text-sm` |
| Placeholder | "Ask StockApp AI about $AAPL, market sentiment, or earnings..." |
| Send Button | `ml-2 text-gray-400 hover:text-white disabled:opacity-50` |
| Send Icon | Lucide `Send` or `ArrowUp`, `w-5 h-5` |

### Validation

- Send button disabled when `value.trim().length === 0`
- Send button disabled when `disabled` prop is true
- Enter key only triggers send when input is valid

### Accessibility

- Input has `aria-label="Type your message"`
- Button has `aria-label="Send message"`
- Focus remains in input after send

---

## TypingIndicator

**Purpose**: Visual feedback while assistant response is being "generated".

### Props

```typescript
interface TypingIndicatorProps {
  className?: string;
}
```

### Behavior Contract

| Input | Action | Output |
|-------|--------|--------|
| Render | Show animated dots | Three bouncing dots visible |

### Visual Specifications

| Element | Tailwind Classes |
|---------|------------------|
| Row | `flex justify-start mb-4` |
| Avatar Space | `w-8 h-8 flex-shrink-0 mr-3` (empty, for alignment) |
| Container | `bg-dark-700 rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1` |
| Dot | `w-2 h-2 bg-gray-400 rounded-full animate-bounce` |
| Dot 1 | `style="animation-delay: 0ms"` |
| Dot 2 | `style="animation-delay: 150ms"` |
| Dot 3 | `style="animation-delay: 300ms"` |

---

## useChat Hook

**Purpose**: Encapsulates chat state management and message handling logic.

### Return Type

```typescript
interface UseChatReturn {
  // State
  messages: Message[];
  isTyping: boolean;
  inputValue: string;

  // Derived
  hasMessages: boolean;
  canSend: boolean;

  // Actions
  sendMessage: (content?: string) => void;  // Uses inputValue if not provided
  setInputValue: (value: string) => void;
}
```

### Behavior Contract

| Action | State Change | Side Effects |
|--------|--------------|--------------|
| sendMessage(content) | Add user message, clear input, set isTyping=true | Schedule simulated response after delay |
| (after 1-2s delay) | Add assistant message, set isTyping=false | None |
| setInputValue(v) | Update inputValue | None |

### Timing

- Response delay: 1000-2000ms (randomized for natural feel)
- Typing indicator visible during delay

---

## useAutoScroll Hook

**Purpose**: Automatically scroll to bottom when new messages arrive.

### Parameters

```typescript
function useAutoScroll(
  dependency: unknown[], // Typically [messages.length]
): RefObject<HTMLDivElement>
```

### Return

- `ref`: Attach to scroll anchor element at bottom of MessageList

### Behavior Contract

| Trigger | Action |
|---------|--------|
| Dependency changes | scrollIntoView({ behavior: 'smooth' }) on ref element |
