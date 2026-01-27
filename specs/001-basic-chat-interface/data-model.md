# Data Model: Basic Chat Interface

**Feature**: 001-basic-chat-interface
**Date**: 2026-01-24
**Updated**: 2026-01-25

## Entities

### Message

Represents a single message in the conversation.

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | string | Unique identifier | Required, UUID format |
| content | string | Message text content | Required, non-empty after trim |
| sender | 'user' \| 'assistant' | Who sent the message | Required, enum |
| timestamp | Date | When message was created | Required, auto-generated |

**Validation Rules**:
- `content` must have at least 1 non-whitespace character
- `sender` must be either 'user' or 'assistant'
- `id` must be unique within conversation

**State Transitions**: None (messages are immutable once created)

---

### Conversation

Represents the collection of messages in the current chat session.

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| messages | Message[] | Ordered list of messages | Required, initialized as empty array |

**Validation Rules**:
- Messages maintain insertion order (chronological)
- New messages append to end of array

**State Transitions**:
- Empty (welcome view) → Has Messages (conversation view) on first send
- Has Messages → More Messages (on subsequent sends)

---

### Suggestion

Represents a predefined prompt suggestion shown on the welcome screen.

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | string | Unique identifier | Required |
| category | string | Category label (uppercase) | Required, e.g., "DEEP ANALYSIS" |
| prompt | string | The suggestion text to send | Required, non-empty |

**Predefined Suggestions**:

| Category | Prompt |
|----------|--------|
| DEEP ANALYSIS | What's the bull case for NVIDIA going into 2025? |
| PORTFOLIO RISK | Analyze my current exposure to tech sector volatility. |
| EARNINGS RECAP | Summarize JPMorgan's latest earnings call sentiment. |
| MACRO TRENDS | Impact of latest CPI data on small-cap equities? |

---

## TypeScript Interfaces

```typescript
// types/chat.ts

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

// Chat state for useChat hook
export interface ChatState {
  messages: Message[];
  isTyping: boolean;
  inputValue: string;
}

// Derived state
export interface DerivedChatState {
  hasMessages: boolean;  // messages.length > 0
  canSend: boolean;      // inputValue.trim().length > 0 && !isTyping
}

export interface ChatActions {
  sendMessage: (content: string) => void;
  setInputValue: (value: string) => void;
  clearInput: () => void;
}

export type UseChat = ChatState & DerivedChatState & ChatActions;
```

---

## Relationships

```text
┌─────────────────┐
│  Conversation   │
│─────────────────│
│ messages: []    │──────┐
└─────────────────┘      │
                         │ contains 0..n
                         ▼
                  ┌─────────────────┐
                  │     Message     │
                  │─────────────────│
                  │ id: string      │
                  │ content: string │
                  │ sender: enum    │
                  │ timestamp: Date │
                  └─────────────────┘

┌─────────────────┐
│   Suggestions   │ (static data)
│─────────────────│
│ [4 items]       │───── onClick ────▶ sendMessage(prompt)
└─────────────────┘
```

---

## Factory Functions

```typescript
// utils/messageFactory.ts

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
```

---

## Validation Functions

```typescript
// utils/validation.ts

export function isValidMessageContent(content: string): boolean {
  return content.trim().length > 0;
}

export function canSendMessage(inputValue: string, isTyping: boolean): boolean {
  return isValidMessageContent(inputValue) && !isTyping;
}
```

---

## Static Data

```typescript
// utils/suggestions.ts

import { Suggestion } from '../types/chat';

export const SUGGESTIONS: Suggestion[] = [
  {
    id: 'deep-analysis',
    category: 'DEEP ANALYSIS',
    prompt: "What's the bull case for NVIDIA going into 2025?",
  },
  {
    id: 'portfolio-risk',
    category: 'PORTFOLIO RISK',
    prompt: 'Analyze my current exposure to tech sector volatility.',
  },
  {
    id: 'earnings-recap',
    category: 'EARNINGS RECAP',
    prompt: "Summarize JPMorgan's latest earnings call sentiment.",
  },
  {
    id: 'macro-trends',
    category: 'MACRO TRENDS',
    prompt: 'Impact of latest CPI data on small-cap equities?',
  },
];
```

```typescript
// utils/simulatedResponses.ts

export const SIMULATED_RESPONSES: string[] = [
  "Based on current analyst sentiment, the outlook appears positive with strong fundamentals supporting growth.",
  "Looking at the technical indicators, we're seeing consolidation near key support levels.",
  "The latest earnings data suggests revenue growth is outpacing market expectations.",
  "From a macro perspective, current monetary policy trends favor this sector.",
  "Analyst consensus shows a bullish outlook with price targets averaging 15% upside.",
  "The risk-reward profile looks favorable given current valuations.",
  "Recent institutional buying activity indicates strong smart money confidence.",
  "Comparing to sector peers, the relative valuation appears attractive.",
  "Key catalysts to watch include upcoming product launches and guidance updates.",
  "The technical setup suggests potential for a breakout above resistance.",
];

export function getRandomResponse(): string {
  const index = Math.floor(Math.random() * SIMULATED_RESPONSES.length);
  return SIMULATED_RESPONSES[index];
}
```
