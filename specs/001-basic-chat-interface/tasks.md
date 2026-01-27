# Tasks: Basic Chat Interface

**Input**: Design documents from `/specs/001-basic-chat-interface/`
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/components.md, quickstart.md

**Tests**: Not explicitly requested in spec. Tests are excluded from this task list.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root (per plan.md)

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Initialize Vite + React + TypeScript project with Tailwind CSS and dark theme configuration

- [x] T001 Initialize Vite project with React TypeScript template and install base dependencies per quickstart.md
- [x] T002 Install and configure Tailwind CSS with PostCSS per quickstart.md
- [x] T003 Configure custom dark theme colors in tailwind.config.js per plan.md color palette
- [x] T004 [P] Install Lucide React icon library: `npm install lucide-react`
- [x] T005 [P] Create directory structure: src/components/Chat, src/hooks, src/types, src/utils
- [x] T006 Update src/index.css with Tailwind directives and dark theme base styles

---

## Phase 2: Foundational (Shared Types & Utilities)

**Purpose**: Core infrastructure that ALL user stories depend on - types, utilities, and hooks

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T007 Create TypeScript interfaces in src/types/chat.ts (Message, Suggestion, ChatState, MessageSender)
- [x] T008 [P] Create message factory functions in src/utils/messageFactory.ts (createMessage, createUserMessage, createAssistantMessage)
- [x] T009 [P] Create validation functions in src/utils/validation.ts (isValidMessageContent, canSendMessage)
- [x] T010 [P] Create suggestions data in src/utils/suggestions.ts (SUGGESTIONS array with 4 stock-themed prompts)
- [x] T011 [P] Create simulated responses in src/utils/simulatedResponses.ts (SIMULATED_RESPONSES array, getRandomResponse function)
- [x] T012 Implement useChat hook in src/hooks/useChat.ts (messages, isTyping, inputValue, sendMessage, setInputValue)
- [x] T013 Implement useAutoScroll hook in src/hooks/useAutoScroll.ts (ref-based scrollIntoView on dependency change)

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Send a Message and Receive Response (Priority: P1) 🎯 MVP

**Goal**: User can type a message, send it, and receive a simulated assistant response with typing indicator

**Independent Test**: Open chat, type message, click send → message appears, typing indicator shows, assistant response appears within 2 seconds

### Implementation for User Story 1

- [x] T014 [P] [US1] Create MessageInput component in src/components/Chat/MessageInput.tsx (input field, send button, Enter key handler, disabled state)
- [x] T015 [P] [US1] Create MessageBubble component in src/components/Chat/MessageBubble.tsx (user: right/white, assistant: left/dark with avatar)
- [x] T016 [P] [US1] Create TypingIndicator component in src/components/Chat/TypingIndicator.tsx (three animated dots with staggered bounce)
- [x] T017 [P] [US1] Create MessageList component in src/components/Chat/MessageList.tsx (scrollable container, maps messages to MessageBubble, auto-scroll anchor)
- [x] T018 [US1] Create ChatContainer component in src/components/Chat/ChatContainer.tsx (orchestrates useChat, conditional render, MessageList + TypingIndicator + MessageInput)
- [x] T019 [US1] Create component barrel export in src/components/Chat/index.ts
- [x] T020 [US1] Integrate ChatContainer into src/App.tsx with dark theme background (bg-dark-900, h-screen)
- [x] T021 [US1] Verify send flow: type message → click send → message appears → typing indicator → response appears

**Checkpoint**: User Story 1 complete - core chat functionality works, can send/receive messages

---

## Phase 4: User Story 2 - View Welcome Screen with Suggestions (Priority: P2)

**Goal**: New users see welcome message with AI avatar and clickable suggestion cards that send prompts

**Independent Test**: Load chat fresh → welcome section visible with avatar, heading, subtitle, 4 suggestion cards → click card → message sent

### Implementation for User Story 2

- [x] T022 [P] [US2] Create WelcomeSection component in src/components/Chat/WelcomeSection.tsx (AI avatar with Bot icon, heading, subtitle per contracts)
- [x] T023 [P] [US2] Create SuggestionCard component in src/components/Chat/SuggestionCard.tsx (category label, prompt text, onClick handler, hover states)
- [x] T024 [US2] Create SuggestionGrid component in src/components/Chat/SuggestionGrid.tsx (2x2 grid layout, maps SUGGESTIONS to SuggestionCard)
- [x] T025 [US2] Update ChatContainer in src/components/Chat/ChatContainer.tsx to show WelcomeSection + SuggestionGrid when messages.length === 0
- [x] T026 [US2] Wire SuggestionGrid onSelect to sendMessage in ChatContainer
- [x] T027 [US2] Update component barrel export in src/components/Chat/index.ts with new components
- [x] T028 [US2] Verify welcome flow: load app → welcome visible → click suggestion → message sent → conversation view appears

**Checkpoint**: User Story 2 complete - welcome screen with suggestions works independently

---

## Phase 5: User Story 3 - View Conversation History (Priority: P3)

**Goal**: Users see full conversation history with visual differentiation and auto-scroll to latest message

**Independent Test**: Send multiple messages → all messages visible in order → new messages auto-scroll into view → user/assistant visually distinct

### Implementation for User Story 3

- [x] T029 [US3] Add role="log" and aria-live="polite" accessibility attributes to MessageList in src/components/Chat/MessageList.tsx
- [x] T030 [US3] Integrate useAutoScroll hook into MessageList for smooth scroll on new messages
- [x] T031 [US3] Verify message history: send 5+ messages → all visible in chronological order → scroll works → user messages right-aligned white, assistant left-aligned dark

**Checkpoint**: User Story 3 complete - conversation history with auto-scroll works

---

## Phase 6: User Story 4 - Clear Input After Sending (Priority: P4)

**Goal**: Input field clears after send and cursor remains focused for next message

**Independent Test**: Type message → send → input field empty → cursor still in input → can immediately type next message

### Implementation for User Story 4

- [x] T032 [US4] Verify clearInput is called after sendMessage in useChat hook (src/hooks/useChat.ts)
- [x] T033 [US4] Add inputRef and focus management to MessageInput in src/components/Chat/MessageInput.tsx
- [x] T034 [US4] Verify clear and focus flow: send message → input cleared → cursor in input → type next message immediately

**Checkpoint**: User Story 4 complete - input clears and maintains focus after send

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final validation, edge cases, and code quality

- [x] T035 [P] Verify empty message prevention: empty/whitespace input → send button disabled → Enter key does nothing
- [x] T036 [P] Verify long message handling: paste 1000+ character message → displays with proper text wrapping
- [x] T037 [P] Verify rapid message handling: send multiple messages quickly → all appear in order → no lost messages
- [x] T038 Verify dark theme consistency: all components use correct bg-dark-* and text colors per ui-design.md
- [x] T039 Create root component barrel export in src/components/index.ts
- [x] T040 Run full user flow validation: fresh load → welcome → suggestion click → conversation → multiple messages → auto-scroll
- [x] T041 Run `npm run build` to verify production build succeeds

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational phase completion
- **Polish (Phase 7)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories. **This is the MVP.**
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Adds to ChatContainer but independently testable
- **User Story 3 (P3)**: Can start after US1 components exist - Enhances MessageList
- **User Story 4 (P4)**: Can start after US1 components exist - Enhances MessageInput/useChat

### Within Each User Story

- Models/types before hooks
- Hooks before components
- Leaf components (MessageBubble) before container components (MessageList)
- Container components (ChatContainer) last
- Verify each story works before moving to next

### Parallel Opportunities

**Setup Phase (T001-T006)**:
- T004 and T005 can run in parallel

**Foundational Phase (T007-T013)**:
- T008, T009, T010, T011 can all run in parallel (different files)
- T012 and T013 depend on T007 (types)

**User Story 1 (T014-T021)**:
- T014, T015, T016, T017 can all run in parallel (leaf components)
- T018 depends on T014-T017 (ChatContainer uses all)

**User Story 2 (T022-T028)**:
- T022 and T023 can run in parallel (leaf components)
- T024 depends on T023 (SuggestionGrid uses SuggestionCard)

---

## Parallel Example: User Story 1 Components

```bash
# Launch all leaf components together:
Task: "Create MessageInput component in src/components/Chat/MessageInput.tsx"
Task: "Create MessageBubble component in src/components/Chat/MessageBubble.tsx"
Task: "Create TypingIndicator component in src/components/Chat/TypingIndicator.tsx"
Task: "Create MessageList component in src/components/Chat/MessageList.tsx"

# Then container component:
Task: "Create ChatContainer component in src/components/Chat/ChatContainer.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (types, utilities, hooks)
3. Complete Phase 3: User Story 1 (core send/receive)
4. **STOP and VALIDATE**: Test sending messages and receiving responses
5. Deploy/demo if ready - this is a functional chat!

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add User Story 1 → Test send/receive → **Deploy (MVP!)**
3. Add User Story 2 → Test welcome/suggestions → Deploy
4. Add User Story 3 → Test history/scroll → Deploy
5. Add User Story 4 → Test input clear/focus → Deploy
6. Polish → Final validation → Production ready

### Story Independence

Each user story can be demonstrated independently:
- **US1**: "User can chat with the assistant"
- **US2**: "New users get helpful prompt suggestions"
- **US3**: "Users can review conversation history"
- **US4**: "Smooth input experience for continuous chatting"

---

## Task Summary

| Phase | Tasks | Parallel Tasks |
|-------|-------|----------------|
| Setup | 6 | 2 |
| Foundational | 7 | 4 |
| User Story 1 (MVP) | 8 | 4 |
| User Story 2 | 7 | 2 |
| User Story 3 | 3 | 0 |
| User Story 4 | 3 | 0 |
| Polish | 7 | 3 |
| **Total** | **41** | **15** |

---

## Notes

- [P] tasks = different files, no dependencies on incomplete tasks
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- MVP (User Story 1) provides full chat functionality with ~21 tasks
