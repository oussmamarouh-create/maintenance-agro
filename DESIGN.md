# Design Brief: MAINTENANCE AGRO

**Purpose**: Professional agricultural equipment management platform targeting French-speaking farm workers and technicians.

**Tone**: Utilitarian minimalism — clean, precise, distraction-free. Inspired by Telegram's restraint applied to agricultural field operations.

**Differentiation**: Dark navy foundation with Telegram blue accents; collapsible sidebar navigation; single-user focus; responsive mobile-first design for field use on phones and desktops.

## Palette

| Token | Light | Dark | Purpose |
|-------|-------|------|---------|
| background | `0.98 0 0` | `0.13 0.04 244` (navy #1a2332) | Page background |
| foreground | `0.15 0 0` | `0.92 0.01 0` (off-white #e5e5e5) | Primary text |
| card | `0.95 0.01 0` | `0.18 0.04 244` (#262d3a) | Card surfaces, elevated |
| primary | `0.55 0.16 262` | `0.55 0.16 262` (Telegram blue #0088cc) | Active states, CTAs |
| accent | `0.55 0.16 262` | `0.55 0.16 262` | Highlights, focus |
| border | `0.85 0.01 0` | `0.29 0.03 244` (#3c4454) | Subtle dividers |
| destructive | `0.55 0.22 25` | `0.65 0.19 22` (red accent) | Delete/error states |
| sidebar | `0.98 0 0` | `0.13 0.04 244` (navy #1a2332) | Sidebar background |
| sidebar-foreground | `0.15 0 0` | `0.92 0.01 0` | Sidebar text |
| sidebar-primary | `0.55 0.16 262` | `0.55 0.16 262` | Sidebar active item |

## Typography

- **Display**: Figtree (distinctive, professional, 700 weight for headings)
- **Body**: DM Sans (clean, readable, excellent on dark backgrounds, 400/700 weights)
- **Mono**: Geist Mono (code, technical data, 400 weight)
- **Scale**: 12px (caption) → 14px (body) → 16px (heading) → 20px (title) → 28px (display)

## Structural Zones

| Zone | Surface | Border | Purpose |
|------|---------|--------|---------|
| Sidebar | `bg-sidebar`, `border-sidebar-border` | `border-r` 1px | Dark navy navigation rail |
| Header | `bg-card`, `border-border` | `border-b` 1px | App name, user avatar |
| Content | `bg-background` | none | Main content area, breathing room |
| Card | `bg-card`, `border-border` | `border` 1px | Equipment items, stat cards, sections |
| Modal/Popover | `bg-popover`, `border-border` | `border` 1px | Overlays, modals, popovers |

## Components & Patterns

- **Sidebar nav items**: Icon (24px) + label, active state filled with primary color, no hover shadow (clean)
- **Cards**: 1px subtle border, no shadow in light; 4px `rounded-sm` corners
- **Buttons**: Primary (filled `bg-primary`), secondary (outlined `border-border`), danger (filled `bg-destructive`), minimal padding
- **Inputs**: `bg-input`, subtle focus ring using primary accent, no shadow
- **Icons**: 20–24px size, monochromatic (use foreground or accent colors)
- **Badge/Tags**: Small, filled cards with muted background, foreground text

## Motion & Interactions

- **Transition default**: `transition-smooth` (0.3s cubic-bezier) applied to state changes (hover, active, focus)
- **No decorative animations**: Focus on clarity, not delight
- **Hover states**: Subtle opacity or color shift, never scaling or rotation

## Spacing & Rhythm

- **Base unit**: 16px (padding/margin on cards and sections)
- **Compact**: 8px (internal card spacing, icon margins)
- **Loose**: 24px (section spacing, top-level containers)
- **Density**: Tight (information-dense tables, lists) to loose (whitespace-rich modals) based on context

## Constraints

- **No gradients**: Flat, solid colors only
- **Minimal shadows**: Subtle depth, not dimensional; reserved for elevated states
- **Responsive**: Mobile-first, works at 320px+; hamburger menu for sidebar on mobile
- **Dark mode only**: Navy background is the primary theme (light mode available but not primary
- **Accessibility**: WCAG AA contrast minimum (0.92 on navy = 15.8:1 contrast ratio)

## Signature Detail

Telegram-blue active state on sidebar items — unmissable, precise, professional. Collapsible sidebar that preserves space on mobile devices.
