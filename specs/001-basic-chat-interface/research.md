# Research: Basic Chat Interface

**Feature**: 001-basic-chat-interface
**Date**: 2026-01-24
**Updated**: 2026-01-25

## Research Summary

This document captures technology decisions and best practices research for implementing a dark-themed stock analysis chat interface with React and Tailwind CSS, based on the UI design specification.

---

## 1. React Chat UI Patterns

**Decision**: Component composition with controlled inputs and welcome/conversation state toggle

**Rationale**:
- ChatContainer manages overall state and toggles between welcome view and conversation view
- WelcomeSection + SuggestionGrid for empty state onboarding
- MessageList handles scrollable conversation history
- MessageBubble provides visual differentiation via props (user vs assistant)
- MessageInput uses controlled input pattern for validation
- Separation enables independent testing and reuse

**Alternatives Considered**:
- Single monolithic component: Rejected due to testing difficulty and poor separation of concerns
- Third-party chat library (e.g., stream-chat-react): Rejected as overkill for simulated responses; doesn't match custom dark theme

---

## 2. State Management Approach

**Decision**: React useState with custom useChat hook managing conversation and UI state

**Rationale**:
- Conversation state is local to chat component tree
- No cross-component or cross-page state sharing needed
- Hook encapsulates: messages array, isTyping boolean, hasMessages boolean (for welcome/conversation toggle)
- Simpler than Context API or Redux for this scope

**State Shape**:
```typescript
interface ChatState {
  messages: Message[];
  isTyping: boolean;
  inputValue: string;
}
// Derived: hasMessages = messages.length > 0
```

**Alternatives Considered**:
- React Context: Unnecessary complexity for single-component state
- Redux/Zustand: Over-engineering for session-only, single-user chat

---

## 3. Welcome Screen to Conversation Transition

**Decision**: Conditional rendering based on messages.length

**Rationale**:
- `messages.length === 0` → render WelcomeSection + SuggestionGrid
- `messages.length > 0` → render MessageList
- Clean separation, no complex animation needed
- Immediate transition on first message (per SC-008: within 500ms)

**Alternatives Considered**:
- Animated crossfade: Nice UX enhancement but adds complexity; defer to future iteration
- Keep welcome visible above messages: Clutters UI, not per design

---

## 4. Suggestion Cards Interaction

**Decision**: Click handler sends suggestion prompt as message immediately

**Rationale**:
- onClick calls sendMessage(suggestionPrompt) directly
- Triggers same flow as manual message send
- Welcome screen disappears as conversation begins
- Simple, predictable behavior

**Suggestion Data Structure**:
```typescript
interface Suggestion {
  category: string;  // "DEEP ANALYSIS", "PORTFOLIO RISK", etc.
  prompt: string;    // "What's the bull case for NVIDIA going into 2025?"
}
```

---

## 5. Dark Theme Implementation

**Decision**: Tailwind CSS custom color palette with semantic naming

**Rationale**:
- Extend Tailwind config with `dark` color scale (900-400)
- Matches exact hex values from UI design
- Semantic usage: `bg-dark-900` for main background, `bg-dark-700` for cards/input
- No dark mode toggle needed (always dark)

**Color Mapping** (from ui-design.md):
| Token | Hex | Tailwind Class |
|-------|-----|----------------|
| bg-primary | #0a0a0a | `bg-dark-900` |
| bg-secondary | #141414 | `bg-dark-800` |
| bg-tertiary | #1a1a1a | `bg-dark-700` |
| border-subtle | #2a2a2a | `border-dark-500` |
| border-input | #3a3a3a | `border-dark-400` |

**Alternatives Considered**:
- CSS variables only: Less integration with Tailwind utilities
- Default Tailwind dark mode: Requires toggle, doesn't match custom palette

---

## 6. Message Bubble Styling

**Decision**: Flexbox alignment with distinct styling per sender, per UI design

**Rationale**:
- User messages: `justify-end`, `bg-white text-black`, right-aligned, rounded corners with flat bottom-right
- Assistant messages: `justify-start`, `bg-dark-700 text-white`, left-aligned with avatar, rounded corners with flat bottom-left
- Clear visual hierarchy and spatial separation
- Matches design specification exactly

**Bubble CSS Classes**:
```
User: "bg-white text-black rounded-2xl rounded-br-md px-4 py-2 max-w-md"
Assistant: "bg-dark-700 text-white rounded-2xl rounded-bl-md px-4 py-2 max-w-lg"
```

**Alternatives Considered**:
- Same alignment, different colors only: Less intuitive, not per design
- Gradient backgrounds: Over-styled, not per design

---

## 7. Typing Indicator Animation

**Decision**: Three dots with staggered bounce animation using Tailwind

**Rationale**:
- Three `w-2 h-2 bg-gray-400 rounded-full` dots
- Tailwind `animate-bounce` with staggered delays (0ms, 150ms, 300ms)
- Positioned same as assistant message (left-aligned with avatar space)
- Shows while `isTyping` is true

**Implementation**:
```html
<span class="animate-bounce" style="animation-delay: 0ms">
<span class="animate-bounce" style="animation-delay: 150ms">
<span class="animate-bounce" style="animation-delay: 300ms">
```

**Alternatives Considered**:
- CSS keyframes pulse: Less playful, dots bounce is industry standard
- Framer Motion: Overkill for simple animation

---

## 8. Auto-Scroll Implementation

**Decision**: useRef with scrollIntoView and useEffect trigger

**Rationale**:
- Ref attached to bottom anchor element in MessageList
- `scrollIntoView({ behavior: 'smooth' })` on messages length change
- Native browser API, no dependencies
- Works reliably across modern browsers

**Alternatives Considered**:
- CSS scroll-snap: Less control over scroll timing
- Third-party scroll library: Unnecessary dependency

---

## 9. Simulated Response Strategy

**Decision**: Stock-analysis-themed canned responses with random selection and delay

**Rationale**:
- Array of 10-15 stock/market-themed responses
- Random selection provides variety appropriate to context
- setTimeout delay (1000-2000ms) simulates processing time
- isTyping=true during delay, then add response and isTyping=false

**Example Responses**:
- "Based on current analyst sentiment, NVIDIA shows strong momentum..."
- "Looking at the technical indicators for the tech sector..."
- "The latest earnings data suggests..."

**Alternatives Considered**:
- Generic responses: Doesn't match stock analysis theme
- AI-generated: Out of scope per assumptions

---

## 10. Input Validation

**Decision**: Trim + length check before send, disabled button visual state

**Rationale**:
- `message.trim().length === 0` prevents empty/whitespace sends
- Send button appears grayed/disabled when input is empty
- Enter key handler includes same validation
- No character limit enforced (accept long messages per edge case)

---

## 11. Icon Library

**Decision**: Lucide React for consistent iconography

**Rationale**:
- Lightweight (~4KB per icon tree-shaken)
- Matches recommended icons from UI design (Bot, Send, Plus)
- Consistent stroke width and style
- React-native components, easy to use

**Icons Needed**:
- `Bot` - AI avatar
- `Send` or `ArrowUp` - Send button
- (Plus icon excluded - New Analysis button out of scope)

**Alternatives Considered**:
- Heroicons: Similar quality, Lucide slightly smaller
- Custom SVGs: Maintenance overhead

---

## 12. Testing Strategy

**Decision**: Vitest + React Testing Library with focus on user flows

**Rationale**:
- Unit tests: Component rendering, props, visual states
- Integration tests: Welcome → send message → conversation flow, suggestion click → message sent
- Test typing indicator appears/disappears
- Coverage targets: 80%+ for components, 100% for useChat hook

**Key Test Scenarios**:
1. Welcome screen renders with suggestions
2. Clicking suggestion sends message
3. Welcome transitions to conversation on first message
4. User message appears right-aligned
5. Assistant message appears left-aligned with avatar
6. Typing indicator shows during response delay
7. Auto-scroll to new messages

---

## Resolved Clarifications

All technical decisions have been made. No outstanding NEEDS CLARIFICATION items.

| Original Unknown | Resolution |
|------------------|------------|
| Framework/tooling | Vite + React 18 + TypeScript |
| Styling approach | Tailwind CSS with custom dark theme colors |
| State management | useState + custom useChat hook |
| Testing framework | Vitest + React Testing Library |
| Response simulation | Stock-themed random selection from canned array with delay |
| Icon library | Lucide React |
| Welcome/conversation toggle | Conditional render based on messages.length |

## Scope Boundaries

**In Scope** (this feature):
- Chat container with welcome and conversation views
- Suggestion cards with click-to-send
- Message bubbles (user and assistant styles)
- Message input with send button
- Typing indicator
- Auto-scroll
- Dark theme

**Out of Scope** (separate features):
- Header navigation
- Left sidebar
- Thread management
- Session persistence
- Authentication
