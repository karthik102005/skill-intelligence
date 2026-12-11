---
name: "Skill Intelligence"
description: "An expressive, brand-led light-mode design system for India's Official Statistical System AI Skill Intelligence and Personalized Learning Platform."
---

## Overview

Skill Intelligence is an AI-enabled professional development and competency intelligence platform built for government employees and statistical professionals in India's Official Statistical System. The visual identity combines the editorial clarity of modern SaaS and EdTech products with institutional trustworthiness—deliberately avoiding dated portal chrome in favor of confident typography, generous whitespace, layered UI previews, and calm, structured data hierarchy.

The primary experience uses a crisp light canvas (`#F8FAFC`) paired with pure white (`#FFFFFF`) elevated cards, punctuated by Deep Midnight Navy (`#14213D`) showcase bands and Royal Indigo (`#4F46E5`) primary actions.

## Colors

The palette balances institutional authority with modern digital clarity:

- **Deep Midnight Navy (`#14213D`):** Anchors high-contrast showcase bands, dark footer surfaces, and primary brand headers.
- **Royal Indigo (`#4F46E5`) & Electric Blue (`#2563EB`):** Drive primary calls to action, interactive states, active progress indicators, and data highlights.
- **Soft Lavender (`#EEF0FF`):** Provides gentle tonal containment for AI-assisted insights, recommended learning tags, and subtle surface transitions.
- **Clean Background (`#F8FAFC`) & White (`#FFFFFF`):** Maintain high legibility and breathable separation between sections and dashboard cards.
- **Primary Text (`#172033`) & Secondary Text (`#64748B`):** Deliver crisp editorial contrast for long-form copy and metadata.
- **Success Green (`#16A34A`):** Reserved strictly for positive competency progress, completed assessments, and verified readiness states.

```yaml
colors:
  midnight-navy: "#14213D"
  on-midnight-navy: "#FFFFFF"
  royal-indigo: "#4F46E5"
  on-royal-indigo: "#FFFFFF"
  electric-blue: "#2563EB"
  on-electric-blue: "#FFFFFF"
  soft-lavender: "#EEF0FF"
  on-soft-lavender: "#14213D"
  success-green: "#16A34A"
  on-success-green: "#272727"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning-amber: "#B45309"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  light:
    primary: "#4F46E5"
    on-primary: "#FFFFFF"
    primary-container: "#EEF0FF"
    on-primary-container: "#14213D"
    secondary: "#2563EB"
    on-secondary: "#FFFFFF"
    secondary-container: "#DBE1FF"
    on-secondary-container: "#00174B"
    background: "#F8FAFC"
    on-background: "#172033"
    surface: "#F8FAFC"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F1F5F9"
    surface-container: "#EEF0FF"
    surface-container-high: "#E2E8F0"
    on-surface: "#172033"
    on-surface-variant: "#64748B"
    outline: "#64748B"
    outline-variant: "#CBD5E1"
    inverse-surface: "#14213D"
    inverse-on-surface: "#F8FAFC"
    inverse-primary: "#C3C0FF"
  dark:
    primary: "#C3C0FF"
    on-primary: "#1D00A5"
    primary-container: "#4F46E5"
    on-primary-container: "#EEF0FF"
    secondary: "#B4C5FF"
    on-secondary: "#002A78"
    secondary-container: "#2563EB"
    on-secondary-container: "#EEF0FF"
    background: "#14213D"
    on-background: "#F8FAFC"
    surface: "#14213D"
    surface-container-lowest: "#0D1B36"
    surface-container-low: "#1B2A4A"
    surface-container: "#233357"
    surface-container-high: "#2E4068"
    on-surface: "#F8FAFC"
    on-surface-variant: "#CBD5E1"
    outline: "#94A3B8"
    outline-variant: "#334155"
    inverse-surface: "#F8FAFC"
    inverse-on-surface: "#14213D"
    inverse-primary: "#4F46E5"
```

## Typography

**Plus Jakarta Sans** serves as the unified typeface across headlines and body copy, bringing geometric clarity, open counters, and executive poise. **Source Code Pro** is reserved for tabular metrics, competency scores, and structured identifiers where precision alignment matters. Every display and headline token above `32px` includes a `-mobile` counterpart for responsive scaling down to `320px`.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 52px
    fontWeight: 800
    lineHeight: 60px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.6px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 38px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -0.8px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.6px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

The page follows a **Fluid-to-Fixed-Max-Width Grid** (`max-w-7xl`, `1280px` container) with generous vertical section breathing room on desktop and comfortable `16px`–`24px` horizontal gutters on mobile (`320px`–`430px`) and tablet (`768px`). An `8px` base rhythm (with `4px` half-steps for tight UI micro-alignments) governs all internal card padding, grid gaps, and section spacing.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  gutter-2xl: 48px
  section-sm: 64px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established primarily through crisp surface contrast (`#F8FAFC` canvas against `#FFFFFF` cards and `#EEF0FF` soft lavender containers) paired with restrained `1px` borders (`outline-variant` `#CBD5E1` at subtle opacity) and diffused ambient shadows tinted with midnight navy (`rgba(20, 33, 61, 0.08)`). Interactive dashboard mockups use layered floating cards with soft depth rather than heavy drop shadows.

## Shapes

Cards, dashboard containers, and buttons use approachable, modern rounded corners that feel structured rather than playful. Interactive pills and status badges use full pill radii.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is purposeful, calm, and responsive. Button hovers and focus transitions resolve quickly (`150ms`), while scroll-reveal section entrances use a smooth decelerating curve (`450ms`). All motion respects `prefers-reduced-motion`, and only `transform` and `opacity` are animated.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  card-hover:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Clear, encouraging, and grounded in practical professional growth. Accessible to non-technical government employees and statistical officers alike—never bureaucratic, never over-hyped.
- **Capitalisation:** Sentence case for body copy, feature descriptions, and navigation items; crisp title case for primary product names, section headlines, and action buttons.
- **Terminology:** Consistently use *competency* (not "skillset"), *skill gap* (not "deficiency"), *personalized learning path* (not "AI curriculum"), and *draft questions for review* (making clear that trainers approve AI-generated MCQs before publishing).
- **Truthfulness & Restraint:** Never fabricate user counts, government endorsements, or live iGOT Karmayogi integration claims; present iGOT Karmayogi readiness and sample catalogue items transparently.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
