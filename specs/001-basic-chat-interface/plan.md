# Implementation Plan: Basic Chat Interface

**Branch**: `001-basic-chat-interface` | **Date**: 2026-01-24 | **Updated**: 2026-01-25 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-basic-chat-interface/spec.md`
**UI Reference**: [ui-design.md](./ui-design.md)

## Summary

Build a dark-themed stock analysis AI chat interface that allows users to send text messages and receive simulated assistant responses. Features include a welcome screen with suggestion prompts, visually distinct message bubbles (user: right-aligned white, assistant: left-aligned dark with avatar), typing indicator, and auto-scrolling conversation history. Implementation uses React with Tailwind CSS and custom dark theme colors.

## Technical Context

**Language/Version**: TypeScript 5.x with React 18.x
**Primary Dependencies**: React, Tailwind CSS, Lucide React (icons)
**Storage**: In-memory state (React useState) - session only, no persistence
**Testing**: Vitest with React Testing Library
**Target Platform**: Modern web browsers (latest 2 versions of Chrome, Firefox, Safari, Edge)
**Project Type**: Web frontend (single-page application)
**Performance Goals**: Response display within 2 seconds, 60 fps scrolling, smooth animations
**Constraints**: No backend required, simulated responses from canned response pool
**Scale/Scope**: Single-user, session-scoped conversation, ~100 messages max per session

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| Component-based architecture | PASS | React components are self-contained and testable |
| Test coverage | PASS | Unit tests for components and integration tests for user flows |
| Simplicity | PASS | Minimal dependencies, focused scope (chat only) |
| Accessibility | PASS | Semantic HTML, keyboard navigation, WCAG AA contrast |

**Gate Result**: PASS - No violations requiring justification.

## Project Structure

### Documentation (this feature)

```text
specs/001-basic-chat-interface/
├── spec.md              # Feature specification
├── plan.md              # This file
├── ui-design.md         # UI design specification
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (component contracts)
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── Chat/
│   │   ├── ChatContainer.tsx      # Main chat wrapper, state orchestration
│   │   ├── WelcomeSection.tsx     # AI avatar, greeting, subtitle
│   │   ├── SuggestionCard.tsx     # Individual suggestion prompt card
│   │   ├── SuggestionGrid.tsx     # 2x2 grid of suggestion cards
│   │   ├── MessageList.tsx        # Scrollable message history
│   │   ├── MessageBubble.tsx      # Individual message display
│   │   ├── MessageInput.tsx       # Text input with send button
│   │   ├── TypingIndicator.tsx    # Animated dots indicator
│   │   └── index.ts               # Component exports
│   └── index.ts                   # Root component exports
├── hooks/
│   ├── useChat.ts                 # Chat state management hook
│   └── useAutoScroll.ts           # Auto-scroll behavior hook
├── types/
│   └── chat.ts                    # TypeScript interfaces
├── utils/
│   ├── simulatedResponses.ts      # Stock-themed canned responses
│   └── suggestions.ts             # Predefined suggestion prompts
├── App.tsx                        # Root application component
├── main.tsx                       # Application entry point
└── index.css                      # Tailwind imports and dark theme

tests/
├── components/
│   ├── ChatContainer.test.tsx
│   ├── WelcomeSection.test.tsx
│   ├── SuggestionGrid.test.tsx
│   ├── MessageList.test.tsx
│   ├── MessageBubble.test.tsx
│   └── MessageInput.test.tsx
├── hooks/
│   └── useChat.test.ts
└── integration/
    └── chat-flow.test.tsx
```

**Structure Decision**: Single frontend project focused on chat components only. Header and sidebar components excluded per scope. Components organized by feature (Chat/) with shared hooks, types, and utilities.

## Dark Theme Configuration

Per UI design specification, extend Tailwind with custom colors:

```javascript
// tailwind.config.js
colors: {
  dark: {
    900: '#0a0a0a',  // bg-primary (main background)
    800: '#141414',  // bg-secondary (cards)
    700: '#1a1a1a',  // bg-tertiary (input, assistant bubbles)
    600: '#1f1f1f',  // bg-active
    500: '#2a2a2a',  // border-subtle
    400: '#3a3a3a',  // border-input
  }
}
```

## Component Visual Mapping

| Component | Background | Text | Border |
|-----------|------------|------|--------|
| Main container | `bg-dark-900` | - | - |
| Welcome avatar | `bg-dark-700` | `text-white` | - |
| Suggestion card | `bg-dark-800` | `text-white` | `border-dark-500` |
| User message | `bg-white` | `text-black` | - |
| Assistant message | `bg-dark-700` | `text-white` | - |
| Message input | `bg-dark-700` | `text-white` | `border-dark-400` |
| Typing indicator | `bg-dark-700` | `text-gray-400` | - |

## Complexity Tracking

> No complexity violations. Design follows minimal viable approach.

| Aspect | Decision | Rationale |
|--------|----------|-----------|
| State management | React useState | Sufficient for single-component chat state |
| Styling | Tailwind CSS + custom dark theme | Direct styling, matches UI design |
| Icons | Lucide React | Lightweight, consistent icon library |
| Animations | Tailwind animate utilities | Built-in bounce for typing dots |
