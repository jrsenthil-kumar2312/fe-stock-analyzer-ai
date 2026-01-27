# UI Design Specification: Basic Chat Interface

**Feature**: 001-basic-chat-interface
**Date**: 2026-01-24
**Reference**: [chat-application-ui-design.png](./chat-application-ui-design.png)

## Design Overview

A dark-themed stock analysis AI chat application with a three-column layout: navigation header, left sidebar for thread management, and main chat area with suggestion prompts.

---

## Color Palette

| Token | Hex Value | Usage |
|-------|-----------|-------|
| `--bg-primary` | `#0a0a0a` | Main background |
| `--bg-secondary` | `#141414` | Sidebar, cards |
| `--bg-tertiary` | `#1a1a1a` | Input field, hover states |
| `--bg-active` | `#1f1f1f` | Active thread, selected states |
| `--border-subtle` | `#2a2a2a` | Card borders, dividers |
| `--border-input` | `#3a3a3a` | Input field border |
| `--text-primary` | `#ffffff` | Headings, primary text |
| `--text-secondary` | `#a0a0a0` | Descriptions, timestamps |
| `--text-muted` | `#666666` | Placeholder text |
| `--accent-primary` | `#ffffff` | Primary buttons, active nav |
| `--accent-hover` | `#e0e0e0` | Button hover states |

### Tailwind Mapping

```javascript
// tailwind.config.js extend
colors: {
  dark: {
    900: '#0a0a0a',  // bg-primary
    800: '#141414',  // bg-secondary
    700: '#1a1a1a',  // bg-tertiary
    600: '#1f1f1f',  // bg-active
    500: '#2a2a2a',  // border-subtle
    400: '#3a3a3a',  // border-input
  },
  gray: {
    400: '#a0a0a0',  // text-secondary
    500: '#666666',  // text-muted
  }
}
```

---

## Layout Structure

```
┌─────────────────────────────────────────────────────────────────────────┐
│ HEADER (h-14)                                                           │
│ ┌─────────────┐                              ┌─────────────────────────┐│
│ │ Logo        │                              │ Nav: Market | AI | Prof ││
│ └─────────────┘                              └─────────────────────────┘│
├──────────────────┬──────────────────────────────────────────────────────┤
│ SIDEBAR (w-64)   │ MAIN CHAT AREA (flex-1)                              │
│                  │                                                      │
│ ┌──────────────┐ │  ┌────────────────────────────────────────────────┐  │
│ │+ NEW ANALYSIS│ │  │ AI Avatar + Welcome Message                    │  │
│ └──────────────┘ │  │ "How can I assist your portfolio today?"       │  │
│                  │  │ Subtitle description text                       │  │
│ RECENT THREADS   │  └────────────────────────────────────────────────┘  │
│ ┌──────────────┐ │                                                      │
│ │ Thread 1 *   │ │  ┌─────────────────┐  ┌─────────────────┐           │
│ ├──────────────┤ │  │ Suggestion 1    │  │ Suggestion 2    │           │
│ │ Thread 2     │ │  │ DEEP ANALYSIS   │  │ PORTFOLIO RISK  │           │
│ ├──────────────┤ │  └─────────────────┘  └─────────────────┘           │
│ │ Thread 3     │ │  ┌─────────────────┐  ┌─────────────────┐           │
│ ├──────────────┤ │  │ Suggestion 3    │  │ Suggestion 4    │           │
│ │ Thread 4     │ │  │ EARNINGS RECAP  │  │ MACRO TRENDS    │           │
│ └──────────────┘ │  └─────────────────┘  └─────────────────┘           │
│                  │                                                      │
│                  │  ┌────────────────────────────────────────────────┐  │
│                  │  │ Input: "Ask StockApp AI about $AAPL..."        │  │
│                  │  └────────────────────────────────────────────────┘  │
└──────────────────┴──────────────────────────────────────────────────────┘
```

---

## Component Specifications

### 1. Header

**Dimensions**: Full width, height `56px` (h-14)

| Element | Specification |
|---------|---------------|
| Logo | Left-aligned, icon + "STOCKAPP" text, `text-white font-bold text-lg` |
| Navigation | Right-aligned, horizontal menu |
| Nav Items | "Market Data", "AI Insights" (active), "Profile" |
| Active Nav | `text-white`, inactive: `text-gray-400 hover:text-white` |
| Background | `bg-dark-900` with bottom border `border-b border-dark-500` |

```html
<!-- Structure -->
<header class="h-14 bg-dark-900 border-b border-dark-500 flex items-center justify-between px-4">
  <div class="flex items-center gap-2">
    <Logo />
    <span class="font-bold text-lg text-white">STOCKAPP</span>
  </div>
  <nav class="flex items-center gap-6">
    <a class="text-gray-400 hover:text-white">Market Data</a>
    <a class="text-white">AI Insights</a>
    <a class="text-gray-400 hover:text-white">Profile</a>
  </nav>
</header>
```

---

### 2. Left Sidebar

**Dimensions**: Width `256px` (w-64), full height minus header

| Element | Specification |
|---------|---------------|
| Background | `bg-dark-900` |
| Padding | `p-4` |
| New Analysis Button | Full width, `bg-white text-black`, rounded, `py-2 px-4` |
| Section Label | "RECENT THREADS", `text-xs text-gray-500 uppercase tracking-wide mt-6 mb-2` |
| Thread Item | `py-3 px-3 rounded-lg cursor-pointer` |
| Thread Active | `bg-dark-600` |
| Thread Hover | `hover:bg-dark-700` |
| Thread Title | `text-white text-sm font-medium` |
| Thread Timestamp | `text-gray-500 text-xs mt-1` |

```html
<!-- Structure -->
<aside class="w-64 bg-dark-900 p-4 flex flex-col">
  <button class="w-full bg-white text-black py-2 px-4 rounded-lg font-medium flex items-center justify-center gap-2">
    <PlusIcon />
    NEW ANALYSIS
  </button>

  <div class="mt-6">
    <span class="text-xs text-gray-500 uppercase tracking-wide">Recent Threads</span>
    <div class="mt-2 space-y-1">
      <div class="py-3 px-3 rounded-lg bg-dark-600">
        <div class="text-white text-sm font-medium">NVIDIA Q4 Outlook</div>
        <div class="text-gray-500 text-xs mt-1">2 hours ago</div>
      </div>
      <!-- More threads -->
    </div>
  </div>
</aside>
```

---

### 3. Main Chat Area

**Dimensions**: Flexible width (flex-1), full height minus header

| Element | Specification |
|---------|---------------|
| Background | `bg-dark-900` |
| Content Max Width | `max-w-3xl mx-auto` (centered, ~768px) |
| Padding | `p-8` |

#### 3a. Welcome Section

| Element | Specification |
|---------|---------------|
| AI Avatar | `w-10 h-10` circle with robot icon, `bg-dark-700 rounded-full` |
| Heading | `text-2xl font-semibold text-white mt-4` |
| Subtext | `text-gray-400 text-base mt-2 max-w-xl` |

```html
<div class="flex flex-col items-center text-center">
  <div class="w-10 h-10 bg-dark-700 rounded-full flex items-center justify-center">
    <RobotIcon class="w-5 h-5 text-white" />
  </div>
  <h1 class="text-2xl font-semibold text-white mt-4">
    How can I assist your portfolio today?
  </h1>
  <p class="text-gray-400 text-base mt-2 max-w-xl">
    I have real-time access to global markets, earnings transcripts, and analyst sentiments.
    Ask me anything about specific tickers or macro trends.
  </p>
</div>
```

#### 3b. Suggestion Cards Grid

| Element | Specification |
|---------|---------------|
| Grid | `grid grid-cols-2 gap-4 mt-8` |
| Card | `bg-dark-800 border border-dark-500 rounded-lg p-4 cursor-pointer` |
| Card Hover | `hover:border-dark-400 hover:bg-dark-700 transition-colors` |
| Card Label | `text-xs text-gray-500 uppercase tracking-wide` |
| Card Text | `text-white text-sm mt-2` |

```html
<div class="grid grid-cols-2 gap-4 mt-8">
  <div class="bg-dark-800 border border-dark-500 rounded-lg p-4 cursor-pointer hover:border-dark-400">
    <span class="text-xs text-gray-500 uppercase tracking-wide">Deep Analysis</span>
    <p class="text-white text-sm mt-2">What's the bull case for NVIDIA going into 2025?</p>
  </div>
  <!-- 3 more cards -->
</div>
```

**Suggestion Card Content**:

| Category | Prompt |
|----------|--------|
| DEEP ANALYSIS | What's the bull case for NVIDIA going into 2025? |
| PORTFOLIO RISK | Analyze my current exposure to tech sector volatility. |
| EARNINGS RECAP | Summarize JPMorgan's latest earnings call sentiment. |
| MACRO TRENDS | Impact of latest CPI data on small-cap equities? |

---

### 4. Message Input Area

**Position**: Fixed at bottom of main area or sticky

| Element | Specification |
|---------|---------------|
| Container | `mt-auto pt-4` (pushes to bottom) |
| Input Wrapper | `bg-dark-700 border border-dark-400 rounded-xl px-4 py-3` |
| Input Field | `bg-transparent text-white placeholder-gray-500 w-full outline-none` |
| Placeholder | "Ask StockApp AI about $AAPL, market sentiment, or earnings..." |
| Send Button | Hidden by default, or icon button on right |

```html
<div class="mt-auto pt-4 pb-6">
  <div class="bg-dark-700 border border-dark-400 rounded-xl px-4 py-3 flex items-center">
    <input
      type="text"
      placeholder="Ask StockApp AI about $AAPL, market sentiment, or earnings..."
      class="bg-transparent text-white placeholder-gray-500 w-full outline-none"
    />
    <button class="ml-2 text-gray-400 hover:text-white">
      <SendIcon />
    </button>
  </div>
</div>
```

---

### 5. Message Bubbles (Conversation View)

When messages exist, replace welcome section with conversation:

#### User Message

| Element | Specification |
|---------|---------------|
| Alignment | Right-aligned (`flex justify-end`) |
| Bubble | `bg-white text-black rounded-2xl rounded-br-md px-4 py-2 max-w-md` |
| Text | `text-sm` |

#### Assistant Message

| Element | Specification |
|---------|---------------|
| Alignment | Left-aligned (`flex justify-start`) |
| Avatar | `w-8 h-8 bg-dark-700 rounded-full mr-3` |
| Bubble | `bg-dark-700 text-white rounded-2xl rounded-bl-md px-4 py-2 max-w-lg` |
| Text | `text-sm` |

```html
<!-- User message -->
<div class="flex justify-end mb-4">
  <div class="bg-white text-black rounded-2xl rounded-br-md px-4 py-2 max-w-md">
    <p class="text-sm">What's the outlook for NVIDIA in 2025?</p>
  </div>
</div>

<!-- Assistant message -->
<div class="flex justify-start mb-4">
  <div class="w-8 h-8 bg-dark-700 rounded-full flex-shrink-0 mr-3 flex items-center justify-center">
    <RobotIcon class="w-4 h-4 text-white" />
  </div>
  <div class="bg-dark-700 text-white rounded-2xl rounded-bl-md px-4 py-2 max-w-lg">
    <p class="text-sm">Based on current analyst sentiment...</p>
  </div>
</div>
```

---

### 6. Typing Indicator

| Element | Specification |
|---------|---------------|
| Position | Left-aligned, same as assistant message |
| Container | `bg-dark-700 rounded-2xl rounded-bl-md px-4 py-3` |
| Dots | Three `w-2 h-2 bg-gray-400 rounded-full` with staggered animation |
| Animation | `animate-bounce` with delays: 0ms, 150ms, 300ms |

```html
<div class="flex justify-start mb-4">
  <div class="w-8 h-8 bg-dark-700 rounded-full flex-shrink-0 mr-3"></div>
  <div class="bg-dark-700 rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1">
    <span class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0ms"></span>
    <span class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 150ms"></span>
    <span class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 300ms"></span>
  </div>
</div>
```

---

## Responsive Behavior

| Breakpoint | Behavior |
|------------|----------|
| Desktop (≥1024px) | Full three-column layout |
| Tablet (768-1023px) | Sidebar collapsible, toggle button in header |
| Mobile (<768px) | Sidebar hidden, full-width chat, bottom sheet for threads |

---

## Iconography

| Icon | Usage | Recommended |
|------|-------|-------------|
| Logo | Header brand | Custom SVG or Lucide `TrendingUp` |
| Robot/AI | Assistant avatar | Lucide `Bot` or `MessageSquare` |
| Plus | New analysis button | Lucide `Plus` |
| Send | Input send button | Lucide `Send` or `ArrowUp` |

---

## Typography

| Element | Font | Size | Weight |
|---------|------|------|--------|
| Logo | System/Inter | 18px | Bold (700) |
| Heading | System/Inter | 24px | Semibold (600) |
| Body | System/Inter | 14px | Regular (400) |
| Label | System/Inter | 12px | Regular (400) |
| Timestamp | System/Inter | 12px | Regular (400) |

---

## Updated Component Structure

Based on the UI design, the component structure should be expanded:

```text
src/
├── components/
│   ├── Layout/
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── MainLayout.tsx
│   ├── Chat/
│   │   ├── ChatContainer.tsx
│   │   ├── WelcomeSection.tsx
│   │   ├── SuggestionCard.tsx
│   │   ├── SuggestionGrid.tsx
│   │   ├── MessageList.tsx
│   │   ├── MessageBubble.tsx
│   │   ├── MessageInput.tsx
│   │   ├── TypingIndicator.tsx
│   │   └── index.ts
│   └── Sidebar/
│       ├── NewAnalysisButton.tsx
│       ├── ThreadList.tsx
│       ├── ThreadItem.tsx
│       └── index.ts
```

---

## Accessibility Notes

- All interactive elements must have focus states (`focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-dark-900`)
- Color contrast ratio meets WCAG AA (white on dark backgrounds)
- Input has associated label (visually hidden if needed)
- Thread list uses proper list semantics (`<ul>`, `<li>`)
- Active states indicated by more than color alone (background change + possible icon)
