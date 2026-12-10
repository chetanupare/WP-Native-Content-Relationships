---
name: Native Content Relationships
description: WordPress-native Nexus Admin light design system for structured content modeling and relationship graphs.
colors:
  wp-blue: "#2271b1"
  wp-blue-hover: "#135e96"
  wp-blue-deep: "#0a4b78"
  wp-blue-mist: "#f0f6fc"
  canvas-slate: "#f1f5f9"
  surface-pure: "#ffffff"
  surface-hover: "#f9fafb"
  surface-muted: "#f3f4f6"
  ink-slate: "#0f172a"
  ink-muted: "#64748b"
  border-hairline: "#e2e8f0"
  border-strong: "#cbd5e1"
  emerald-healthy: "#10b981"
  amber-caution: "#f59e0b"
  crimson-error: "#ef4444"
  azure-info: "#3b82f6"
typography:
  display:
    fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.38
    letterSpacing: "0em"
  label:
    fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.02em"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  pill: "9999px"
spacing:
  unit: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.wp-blue}"
    textColor: "{colors.surface-pure}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-primary-hover:
    backgroundColor: "{colors.wp-blue-hover}"
  button-secondary:
    backgroundColor: "{colors.surface-pure}"
    textColor: "{colors.ink-slate}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
  card-surface:
    backgroundColor: "{colors.surface-pure}"
    textColor: "{colors.ink-slate}"
    rounded: "{rounded.lg}"
    padding: "16px"
  input-field:
    backgroundColor: "{colors.surface-pure}"
    textColor: "{colors.ink-slate}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
---

# Design System: Native Content Relationships

## Overview

**Creative North Star: "The Relational Blueprint"**

Native Content Relationships uses the Nexus Admin light design system (`--nc-*` tokens in `assets/css/stitch-admin.css`) to make structured content modeling feel native to WordPress while delivering high-density architectural clarity. Crisp white surfaces sit over cool slate backgrounds with 1px hairline borders, WordPress Blue primary actions, and restrained semantic badges.

Every surface—from the main relationship manager (`stitch-admin.css`) to the guided setup wizard (`wizard.css`) and visual relationship graph (`graph.css`)—shares one 4px spatial grid and a single font family pairing so complex cardinality, directionality, and database diagnostics stay calm and scannable.

**Key Characteristics:**
- Light, WordPress-native surfaces with `#2271b1` WordPress Blue primary actions
- Strict 4px grid unit (`4px`–`48px` spacing scale) and `13px` dense operational body typography
- Crisp `1px` hairline borders paired with subtle micro-shadows for structural separation
- Monospaced identifiers for relationship slugs, post IDs, WP-CLI commands, and REST queries

## Colors

The palette pairs cool slate-gray neutrals with WordPress Blue (`colors.wp-blue`) as the sole interactive brand accent and semantic status tones reserved for health and validation.

### Primary
- **WP Blue** (`colors.wp-blue`): Primary buttons, active navigation items, progress fills, and focus accents.
- **WP Blue Hover** (`colors.wp-blue-hover`): Hover state for primary buttons and interactive links.
- **WP Blue Deep** (`colors.wp-blue-deep`): Pressed/active state for primary buttons.
- **WP Blue Mist** (`colors.wp-blue-mist`): Subtle active row/card tint and selected preset highlights.

### Secondary
- **Azure Info** (`colors.azure-info`): Wizard step gradients, informational notices, and directional graph edges.

### Neutral
- **Canvas Slate** (`colors.canvas-slate`): Root admin workspace backdrop behind elevated cards.
- **Surface Pure** (`colors.surface-pure`): Primary card, modal, input, and sidebar background.
- **Surface Hover** (`colors.surface-hover`): Subtle table row and list-item hover background.
- **Surface Muted** (`colors.surface-muted`): Toolbar wells, secondary badges, and disabled control fills.
- **Ink Slate** (`colors.ink-slate`): Headings, relationship labels, and primary body text.
- **Ink Muted** (`colors.ink-muted`): Helper descriptions, timestamps, directionality arrows, and secondary labels.
- **Border Hairline** (`colors.border-hairline`): 1px structural borders on cards, dividers, and inputs.
- **Border Strong** (`colors.border-strong`): Hover borders and active form field outlines.

### Semantic Status
- **Emerald Healthy** (`colors.emerald-healthy`): Validated indexes, active sync status, and completed wizard steps.
- **Amber Caution** (`colors.amber-caution`): Constraint warnings, orphaned items, and expiring relationships.
- **Crimson Error** (`colors.crimson-error`): Broken integrity checks, failed validations, and destructive actions.

### Named Rules
**The WordPress Native Rule.** WordPress Blue (`#2271b1`) is the sole primary interactive hue; semantic greens, ambers, and reds appear only for system health and validation states.

## Typography

**Display Font:** `Inter`, system-ui, `-apple-system`, sans-serif
**Body Font:** `Inter`, system-ui, `-apple-system`, sans-serif
**Label/Mono Font:** `ui-monospace`, `SFMono-Regular`, `Menlo`, `Monaco`, `Consolas`, monospace

**Character:** Compact, high-clarity sans-serif tuned for dense `wp-admin` tables and inspection panels (`13px` / `18px` base), paired with system monospace for relationship slugs, SQL/CLI commands, and REST endpoints.

### Hierarchy
- **Display** (600, `1.125rem`, line-height `1.3`): Top bar page title and wizard step headers.
- **Body** (400, `0.8125rem`, line-height `1.38`): Admin table cells, relationship cards, and configuration labels.
- **Label** (600, `0.75rem`, line-height `1.2`, letter-spacing `0.02em`): Section headers, cardinality chips (`1:1`, `1:N`, `M:N`), and status tags.
- **Mono** (400, `0.75rem`, line-height `1.5`): Relationship type slugs, object IDs, and code/query examples.

### Named Rules
**The Slug-In-Mono Rule.** Relationship type slugs, post/user/term IDs, and CLI/REST snippets always render in monospace so schemas remain unambiguous.

## Layout

The Nexus Admin shell (`nc-stitch`) uses a fixed-width sidebar (`220px`) paired with a `56px` sticky topbar inside `#wpcontent`, keeping native WordPress left navigation intact while reclaiming full content width.

- **Grid Unit:** Strict `4px` base unit (`4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `40px`, `48px`).
- **Metaboxes & Relationship Panels:** Responsive auto-fit CSS Grid (`minmax(300px, 1fr)`, `20px` gap) for post/user/term relationship boxes.
- **Setup Wizard:** Two-column guided stepper with progress bar, preset cards, and live summary.

## Elevation & Depth

Surfaces rely on crisp `1px` hairline borders (`#e2e8f0`) over the `#f1f5f9` canvas, reinforced by ultra-subtle micro-shadows so white cards separate cleanly without heavy floating blur.

### Shadow Vocabulary
- **Subtle Card (`--nc-shadow-sm`):** `0 1px 2px 0 rgba(0, 0, 0, 0.05)` — Default resting elevation for cards and buttons.
- **Elevated Panel (`--nc-shadow-md`):** `0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05)` — Hover states, dropdowns, and wizard cards.
- **Modal / Popover (`--nc-shadow-lg`):** `0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -4px rgba(0, 0, 0, 0.02)` — Overlays, inspection drawers, and relationship modals.

### Named Rules
**The Micro-Shadow Rule.** Keep shadow opacity at or below `0.05`; borders carry primary structure while shadows provide gentle edge separation.

## Shapes

Controlled, architectural rounding across every tier:
- **Tight controls & tags:** `4px` (`--nc-radius-sm`) for compact badges and legacy metabox rows.
- **Standard buttons & inputs:** `6px` (`--nc-radius-md`).
- **Cards & panels:** `8px` (`--nc-radius-lg`).
- **Wizard hero & modal containers:** `12px` (`--nc-radius-xl`).
- **Status pills & avatars:** `9999px` (`--nc-radius-full`).

## Components

### Buttons
Crisp WordPress-aligned controls with clear hover/active steps.
- **Shape:** Standard rounding (`6px`).
- **Primary:** WP Blue (`#2271b1`) fill with white text (`8px 16px` padding), darkening to `#135e96` on hover and `#0a4b78` on active.
- **Secondary:** Pure white fill (`#ffffff`) with `1px solid #e2e8f0` border and `#0f172a` text, shifting to `#f9fafb` and `#cbd5e1` border on hover.

### Chips & Cardinality Badges
Compact inline metadata tags for relationship direction (`↔`, `→`), cardinality (`1:1`, `1:N`, `M:N`), and status.
- **Style:** Semantic tinted background (`#d1fae5`, `#fef3c7`, `#fee2e2`, `#dbeafe`) or muted slate (`#f3f4f6`) with `12px` semibold text and `9999px` pill radius.

### Cards / Containers
Clean white panels over cool slate canvas.
- **Corner Style:** `8px` (`12px` in Setup Wizard).
- **Background:** `#ffffff` on `#f1f5f9`.
- **Border:** `1px solid #e2e8f0` (shifts to `#2271b1` when selected in preset pickers).
- **Internal Padding:** `16px` (`24px` in wizard cards).

### Inputs / Fields
WordPress-compatible crisp fields.
- **Style:** `#ffffff` background, `1px solid #e2e8f0` border, `6px` radius, `8px 12px` padding.
- **Focus:** Border shifts to `#2271b1` with subtle `#f0f6fc` ring.

### Signature Component: Visual Relationship Graph & Wizard Cards
Interactive node/edge relationship inspector (`graph.css`) and multi-step Setup Wizard (`wizard.css`) with WordPress Blue directional gradients, live constraint previews, and one-click preset selection.

## Do's and Don'ts

### Do:
- **Do** use `--nc-*` CSS custom properties on a strict `4px` spacing grid across all admin, wizard, and graph views.
- **Do** keep `#wpcontent` native WordPress sidebar margins intact while resetting `#wpbody-content` padding cleanly inside `.nc-stitch`.
- **Do** preserve `1px solid #e2e8f0` borders on all light cards so surfaces never bleed into `#f1f5f9`.

### Don't:
- **Don't** hardcode un-tokenized colors when an `--nc-*` variable exists in `assets/css/stitch-admin.css`.
- **Don't** mix heavy dark-mode drop shadows onto light Nexus Admin cards.
- **Don't** omit directionality indicators (`→` / `↔`) or cardinality labels on relationship type rows.
