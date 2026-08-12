---
name: arjun713 Portfolio
description: A technical-editorial portfolio for AI systems, open source, and developer tooling.
colors:
  canvas: "#091326"
  surface: "#0e1a31"
  surface-raised: "#142440"
  ink: "#f4f7ff"
  muted: "#aab7ce"
  line: "#2a3e60"
  signal-blue: "#5878ff"
  signal-blue-soft: "#91a5ff"
typography:
  display:
    fontFamily: "Chakra Petch, sans-serif"
    fontSize: "clamp(2.3rem, 4.2vw, 5.8rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.045em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(0.92rem, 1.2vw, 1.1rem)"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "DM Mono, monospace"
    fontSize: "0.72rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.06em"
rounded:
  compact: "4px"
  control: "8px"
  frame: "14px"
spacing:
  compact: "0.65rem"
  standard: "1.25rem"
  section: "clamp(3rem, 5vw, 5rem)"
components:
  button-primary:
    backgroundColor: "{colors.signal-blue}"
    textColor: "{colors.ink}"
    rounded: "{rounded.compact}"
    padding: "0 0.85rem"
    height: "2.45rem"
  button-secondary:
    backgroundColor: "rgba(8,17,35,0.12)"
    textColor: "{colors.ink}"
    rounded: "{rounded.compact}"
    padding: "0 0.85rem"
    height: "2.45rem"
---

# Design System: arjun713 Portfolio

## Overview

**Creative North Star: "The Retrieval Field Manual"**

This portfolio feels like a precise technical field document brought to life: dark blue operating surfaces, luminous signal-blue metadata, and oversized engineered type. It should make recruiters feel that the work is inspectable, practical, and alive rather than packaged as a generic product pitch.

The full-bleed animated hero is atmospheric rather than decorative; its motion gives the opening a sense of a live retrieval field. Content sections become quieter, bordered dossiers that reward scanning. The visual system stays boxy, technical, and deliberately sparse.

**Key Characteristics:**

- Editorial display type meets operational mono labels.
- Blue is a scarce signal color, not an all-purpose decoration.
- Borders and tonal layers create structure before shadows do.
- Project work and verifiable paths outward take priority over ornamental UI.

## Colors

The palette is dark-mode-first navy with one electric signal blue, backed by a high-contrast light theme that preserves the same hierarchy.

### Primary

- **Signal Blue** (`#5878ff`): Calls to action, active states, metadata emphasis, and the GSoC contribution title.
- **Signal Blue Soft** (`#91a5ff`): Secondary links, labels, and technical markers.

### Neutral

- **Night Canvas** (`#091326`): Main page field.
- **Dossier Surface** (`#0e1a31`): Framed sections and navigation background.
- **Raised Surface** (`#142440`): Marquee and raised context.
- **Paper Ink** (`#f4f7ff`): Primary reading color.
- **Field Note** (`#aab7ce`): Supporting body copy.
- **Blueprint Line** (`#2a3e60`): Borders, dividers, and technical framing.

### Named Rules

**The Signal Scarcity Rule.** Use electric blue for action, state, and proof; do not flood entire surfaces with it.

## Typography

**Display Font:** Chakra Petch, sans-serif.

**Body Font:** Manrope, sans-serif.
**Label/Mono Font:** DM Mono, monospace.

**Character:** The display face carries the engineered, all-caps editorial voice; Manrope handles readable human explanation; DM Mono makes dates, metadata, and controls feel inspectable.

### Hierarchy

- **Display** (700, `clamp(3.2rem, 4.2vw, 5.8rem)`, 0.88): Hero statement and the few highest-impact experience titles.
- **Headline** (700, `clamp(2.3rem, 3.6vw, 4.25rem)`, 0.9): Section titles.
- **Title** (700, `clamp(1.45rem, 2vw, 2.15rem)`, 0.96): Project and capability titles.
- **Body** (400, `clamp(0.92rem, 1.2vw, 1.1rem)`, 1.65): Supporting narrative with a constrained readable measure.
- **Label** (700, 0.65–0.75rem, uppercase, 0.055–0.075em tracking): Metadata, action labels, navigation, and proof signals.

### Named Rules

**The Two-Voice Rule.** Display type earns attention; mono type proves detail. Do not use either as generic decoration.

## Layout

The hero runs edge-to-edge, with only its text column constrained. Interior content uses a wide `120rem` maximum and generous responsive padding. Project work is a two-by-two grid on desktop and stacks to one column below 980px. Skills move from four columns to two at 1200px and one at 700px. The sticky navigation is inset on desktop and becomes a compact two-row control on mobile.

The baseline rhythm is 0.65rem for compact controls, 1.25rem for normal content gaps, and `clamp(3rem, 5vw, 5rem)` for section cadence. Sections use borders and dividers rather than nested cards.

## Elevation & Depth

Depth is mostly tonal: navy canvas behind slightly lighter dossier surfaces. The navigation alone uses soft ambient elevation and backdrop blur, because it must stay legible over the animated hero. Project covers lift by 3px on hover; other content remains structurally flat.

### Shadow Vocabulary

- **Glass Navigation** (`0 16px 40px rgba(0,0,0,.22), inset 0 1px 0 rgba(255,255,255,.14)`): Floating context over the hero.
- **Scrolled Navigation** (`0 18px 48px rgba(0,0,0,.32), inset 0 1px 0 rgba(255,255,255,.12)`): Stronger navigation separation after the hero.

### Named Rules

**The Flat Evidence Rule.** Evidence sections use lines and tonal planes; reserve shadows for floating navigation and interactive lift.

## Shapes

The system is deliberately boxy. Controls use 4px or 8px radii; framed sections use 14px; ordinary project layouts remain square and border-led. Avoid pill controls, soft cards, and rounded dashboard mosaics.

## Components

### Buttons

- **Shape:** Compact, technical rectangles (4px radius) with mono uppercase labels.
- **Primary:** Signal blue background, paper-ink text, 2.45rem minimum height.
- **Secondary:** Transparent navy treatment with a clear border.
- **Hover / Focus:** Lift 2px or change border/foreground; focus must remain visible without relying on color alone.

### Navigation

- **Style:** Inset glass frame with 8px corners, blurred translucent navy, centered mono navigation, and right-aligned utility controls.
- **States:** Underline and brightness establish active/hover state; the frame becomes substantially more opaque after the hero.
- **Mobile:** Wordmark and controls stay on row one; navigation scrolls horizontally on row two.

### Project Entries

- **Style:** No outer card. A 3:2 cover receives the frame; adjacent copy supplies metadata, proof, and outbound links.
- **Hover:** Cover shifts up 3px and its border becomes signal blue.

### Dossier Frames

- **Style:** Surface fill, Blueprint Line border, 14px corner radius, generous inset spacing.
- **Use:** Experience and contact only, where a framed technical record adds meaning.

### Signature Component: Retrieval Field Hero

An animated WebGL wave field sits behind a limited-width hero statement and its actions. It must support dark and light themes, never compete with the text, and obey reduced-motion preferences.

## Do's and Don'ts

### Do:

- **Do** keep the hero as a single full-bleed atmospheric composition with readable left-anchored content.
- **Do** use blue as evidence, interaction, and state—not background filler.
- **Do** pair strong display hierarchy with concrete, human technical copy.
- **Do** preserve thin rules, mono labels, and wide scanning layouts for recruiter review.
- **Do** make every motion optional for people who prefer reduced motion.

### Don't:

- **Don't** introduce rounded pill controls, generic SaaS cards, stat mosaics, or decorative logo clouds.
- **Don't** place long body copy at headline contrast or allow it to compete with display type.
- **Don't** let mobile navigation consume the hero’s first viewport without a compensating compact treatment.
- **Don't** add cyan gradient ornaments outside the one intentional animated hero field.
- **Don't** use unrelated design documentation or curriculum-era rules as visual authority for this portfolio.
