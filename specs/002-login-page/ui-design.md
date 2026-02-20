# UI Design Specification: Authentication Pages

**Reference**: [login-page-with-create-account.png](./login-page-with-create-account.png)
**Created**: 2026-01-31

## Design Overview

The authentication pages follow a dark theme design consistent with the chat interface. The layout features a centered form with clear visual hierarchy, social login options prominently displayed, and a clean header/footer structure.

## Color Palette

Inherits from the existing application dark theme:

| Color | Hex | Usage |
|-------|-----|-------|
| Background | #0a0a0a | Page background (dark-900) |
| Card/Form Background | #141414 | Form container background (dark-800) |
| Input Background | #1a1a1a | Input field background (dark-700) |
| Input Border | #2a2a2a | Input field borders (dark-500) |
| Text Primary | #ffffff | Headings, primary text |
| Text Secondary | #9ca3af | Subtitles, labels, placeholders |
| Text Muted | #6b7280 | Footer text, dividers |
| Accent/CTA | #10b981 | CREATE ACCOUNT button (emerald/teal) |
| Link | #60a5fa | Sign In link (blue) |
| Error | #ef4444 | Error messages (red) |
| Social Button BG | #1f1f1f | Google/Apple button background (dark-600) |
| Social Button Border | #3a3a3a | Google/Apple button border (dark-400) |

## Layout Structure

### Overall Page Layout

```
┌─────────────────────────────────────────────────────────────┐
│ HEADER (fixed height ~60px)                                 │
│ ┌─────────────┐                    ┌───────────────────────┐│
│ │ STOCKAPP    │                    │ Market Data │ AI... ││
│ │ (logo)      │                    │ (nav links)          ││
│ └─────────────┘                    └───────────────────────┘│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                    MAIN CONTENT                             │
│                    (centered form)                          │
│                    max-width: 400px                         │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ FOOTER (fixed height ~40px)                                 │
│ ┌───────────────┐   ┌──────────────┐   ┌─────────────────┐ │
│ │Terms Privacy  │   │System Status │   │© 2024 STOCKAPP  │ │
│ │Security       │   │• OPERATIONAL │   │                 │ │
│ └───────────────┘   └──────────────┘   └─────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### Header Component

- **Height**: ~60px
- **Background**: transparent (inherits page background)
- **Layout**: Flexbox, space-between
- **Left**: STOCKAPP logo with icon
- **Right**: Navigation links (Market Data, AI Insights, Pricing)
- **Nav link styling**: Text secondary color, hover state

### Main Content (Create Account Form)

```
┌────────────────────────────────────────┐
│                                        │
│          Join the Future               │  <- Heading (white, large)
│                                        │
│   Unlock premium AI analysis and       │  <- Subtitle (gray, smaller)
│   real-time insights.                  │
│                                        │
│  ┌─────────────────┐ ┌───────────────┐│
│  │  G  GOOGLE      │ │    APPLE     ││  <- Social buttons (side by side)
│  └─────────────────┘ └───────────────┘│
│                                        │
│         ─── OR REGISTER WITH ───       │  <- Divider with text
│                                        │
│  EMAIL ADDRESS                         │  <- Label (small, gray)
│  ┌────────────────────────────────────┐│
│  │ name@company.com                   ││  <- Input (placeholder)
│  └────────────────────────────────────┘│
│                                        │
│  PASSWORD                              │
│  ┌────────────────────────────────────┐│
│  │ ••••••••                           ││
│  └────────────────────────────────────┘│
│                                        │
│  CONFIRM PASSWORD                      │
│  ┌────────────────────────────────────┐│
│  │ ••••••••                           ││
│  └────────────────────────────────────┘│
│                                        │
│  ☐ I agree to the Terms of Service    │  <- Checkbox with links
│    and Privacy Policy                  │
│                                        │
│  ┌────────────────────────────────────┐│
│  │       CREATE ACCOUNT               ││  <- CTA Button (green/teal)
│  └────────────────────────────────────┘│
│                                        │
│   Already have an account? Sign In     │  <- Toggle link
│                                        │
└────────────────────────────────────────┘
```

### Form Element Specifications

#### Heading
- **Text**: "Join the Future"
- **Font size**: 2rem / 32px
- **Font weight**: Bold (700)
- **Color**: White (#ffffff)
- **Alignment**: Center

#### Subtitle
- **Text**: "Unlock premium AI analysis and real-time insights."
- **Font size**: 0.875rem / 14px
- **Font weight**: Normal (400)
- **Color**: Gray (#9ca3af)
- **Alignment**: Center
- **Margin bottom**: 24px

#### Social Login Buttons
- **Layout**: Two buttons side by side with gap
- **Width**: Equal width, ~50% each minus gap
- **Height**: 44px
- **Background**: dark-600 (#1f1f1f)
- **Border**: 1px solid dark-400 (#3a3a3a)
- **Border radius**: 8px
- **Text**: "GOOGLE" / "APPLE" (uppercase, small caps)
- **Icon**: Google 'G' logo / Apple logo (left of text)
- **Hover**: Slightly lighter background

#### Divider
- **Text**: "OR REGISTER WITH"
- **Font size**: 0.75rem / 12px
- **Color**: Muted gray (#6b7280)
- **Style**: Horizontal lines on each side of text
- **Margin**: 24px vertical

#### Input Labels
- **Font size**: 0.75rem / 12px
- **Font weight**: Medium (500)
- **Color**: Gray (#9ca3af)
- **Text transform**: Uppercase
- **Letter spacing**: 0.05em
- **Margin bottom**: 8px

#### Input Fields
- **Height**: 44px
- **Background**: dark-700 (#1a1a1a)
- **Border**: 1px solid dark-500 (#2a2a2a)
- **Border radius**: 8px
- **Padding**: 12px 16px
- **Font size**: 0.875rem / 14px
- **Text color**: White
- **Placeholder color**: Gray (#6b7280)
- **Focus state**: Border color accent or blue
- **Error state**: Border color red, error message below
- **Margin bottom**: 16px

#### Checkbox
- **Size**: 16px x 16px
- **Border**: 1px solid dark-400
- **Border radius**: 4px
- **Checked state**: Accent color fill with checkmark
- **Label**: Normal text with inline links
- **Links**: "Terms of Service" and "Privacy Policy" in link color

#### Create Account Button
- **Width**: 100%
- **Height**: 48px
- **Background**: Accent/teal (#10b981)
- **Border radius**: 24px (fully rounded)
- **Font size**: 0.875rem / 14px
- **Font weight**: Medium (500)
- **Text transform**: Uppercase
- **Letter spacing**: 0.1em
- **Color**: White
- **Hover**: Slightly darker shade
- **Disabled state**: Opacity 0.5, cursor not-allowed
- **Loading state**: Spinner icon, text "Creating..."

#### Toggle Link
- **Text**: "Already have an account? **Sign In**"
- **Font size**: 0.875rem / 14px
- **Color**: Gray with "Sign In" in link color (blue)
- **Alignment**: Center
- **Margin top**: 24px

### Sign In Form Variation

The Sign In form is similar but simpler:

```
┌────────────────────────────────────────┐
│                                        │
│           Welcome Back                 │  <- Different heading
│                                        │
│   Sign in to access your account       │  <- Different subtitle
│                                        │
│  ┌─────────────────┐ ┌───────────────┐│
│  │  G  GOOGLE      │ │    APPLE     ││
│  └─────────────────┘ └───────────────┘│
│                                        │
│         ─── OR SIGN IN WITH ───        │  <- Different divider text
│                                        │
│  EMAIL ADDRESS                         │
│  ┌────────────────────────────────────┐│
│  │ name@company.com                   ││
│  └────────────────────────────────────┘│
│                                        │
│  PASSWORD                              │
│  ┌────────────────────────────────────┐│
│  │ ••••••••                           ││
│  └────────────────────────────────────┘│
│                                        │
│  ┌────────────────────────────────────┐│
│  │          SIGN IN                   ││  <- Different button text
│  └────────────────────────────────────┘│
│                                        │
│   Don't have an account? Create Account│  <- Different toggle text
│                                        │
└────────────────────────────────────────┘
```

**Differences from Create Account:**
- Heading: "Welcome Back"
- Subtitle: "Sign in to access your account"
- Divider: "OR SIGN IN WITH"
- No Confirm Password field
- No Terms checkbox
- Button: "SIGN IN"
- Toggle: "Don't have an account? Create Account"

### Footer Component

- **Height**: ~40px
- **Background**: transparent
- **Layout**: Flexbox, space-between, items-center
- **Left section**: Legal links (Terms, Privacy, Security)
- **Center section**: System status with indicator dot
- **Right section**: Copyright text
- **Text size**: 0.75rem / 12px
- **Text color**: Muted gray (#6b7280)

#### System Status Indicator
- **Dot**: 8px circle, green (#10b981) when operational
- **Text**: "SYSTEM STATUS: OPERATIONAL"

## Responsive Behavior

### Mobile (< 640px)
- Form width: 100% with padding
- Social buttons: Stack vertically
- Header nav: Hamburger menu or hidden
- Footer: Stack vertically, centered

### Tablet (640px - 1024px)
- Form width: 400px centered
- Full layout maintained

### Desktop (> 1024px)
- Form width: 400px centered
- Full layout with generous whitespace

## States & Interactions

### Input States
1. **Default**: Dark background, subtle border
2. **Focus**: Highlighted border (blue/accent)
3. **Filled**: Same as default with white text
4. **Error**: Red border, error message below
5. **Disabled**: Lower opacity

### Button States
1. **Default**: Accent color background
2. **Hover**: Slightly darker
3. **Active/Pressed**: Even darker
4. **Disabled**: Low opacity, no hover effect
5. **Loading**: Spinner, "Creating..." / "Signing in..."

### Error Messages
- **Position**: Below the relevant input field
- **Color**: Red (#ef4444)
- **Font size**: 0.75rem / 12px
- **Icon**: Optional warning icon
- **Animation**: Fade in

### Success State
- Brief success message or immediate redirect
- Optional: Green checkmark animation

## Accessibility

- All form inputs have associated labels
- Error messages are associated with inputs via aria-describedby
- Focus states are clearly visible
- Color contrast meets WCAG AA standards
- Form can be navigated via keyboard
- Screen reader friendly error announcements
