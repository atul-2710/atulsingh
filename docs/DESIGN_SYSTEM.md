# Public Portfolio Design System

Version: 1.0
Project: ATUL Ecosystem

## 1. Design Philosophy

The public portfolio is atmospheric, editorial,
minimal, interactive and accessible.

It shares visual identity with ATUL/OS while
prioritizing storytelling and visitor experience.

## 2. Brand Palette

| Colour | Hex |
|---|---|
| Midnight | #020b1d |
| Deep Ocean | #0a1c3a |
| Atmospheric Blue | #4b7aab |
| Glacier | #a3cbeb |
| Electric Ice | #7ff0ff |
| Ice White | #f4fbff |

## 3. Typography

Primary: Schibsted Grotesk
Monospace: Geist Mono

Both fonts are delivered using next/font.

Use monospace typography for technical labels,
timestamps, version numbers and code snippets.

## 4. Semantic Design Tokens

The source of truth is src/app/globals.css.

Use semantic Tailwind utilities for interface
backgrounds, text, borders and component states.

Fixed brand colours are reserved for deliberate
atmospheric experiences.

## 5. Appearance

Supported modes:

- Dark
- Light
- System

Default: Dark

Appearance is managed through next-themes.

Preferences are stored locally in the browser
using the atul-portfolio-theme storage key.

## 6. Layout

Maximum content width: 1152px
Base spacing unit: 4px
Base border radius: 10px

Horizontal spacing:

- Mobile: 20px
- Tablet: 32px
- Desktop: 48px

Articles should use narrower readable line lengths.

## 7. Components

UI primitives use Radix-based shadcn/ui.

Shared components include:

- ThemeProvider
- ThemeSwitcher
- PageContainer

Components must use semantic theme tokens.

Prefer reusable compositions instead of
duplicating component styles.

## 8. Motion

Motion should support communication,
not distract from content.

Prefer opacity and transform animations.

Recommended durations:

- Micro-interactions: 120-180ms
- Component transitions: 180-250ms
- Entrance animations: 300-500ms

Respect prefers-reduced-motion.

Canvas effects and Motion components must
implement reduced-motion handling individually.

## 9. Accessibility

Target WCAG 2.2 AA.

Requirements:

- Visible keyboard focus.
- Meaningful accessible names.
- Semantic document structure.
- Readable text contrast.
- Keyboard-operable controls.
- Reduced-motion support.
- Responsive layouts.

Contrast and accessibility testing will be
formalized in Issue #9.

## 10. Design System Showcase

The temporary homepage demonstrates:

- Brand colours
- Typography
- Appearance switching
- UI primitives
- Status colours
- Loading states
- Atmospheric gradient

The showcase is a development reference,
not the final public homepage.

## 11. Future Implementation

The interactive legacy landing page will be
migrated to React in Issue #5.

Reusable navigation and footer components
will be implemented in Issue #6.
