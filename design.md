Font for headings: //use this only
@import url('https://fonts.googleapis.com/css2?family=Jersey+10&display=swap');
</style>

# design.md — AI Engineering from Scratch
> Reverse-engineered design specification for `aiengineeringfromscratch.com`  
> Curriculum v1.0 · 2026 open source · MIT

---

## 1. Brand Identity

### Concept
The site's entire aesthetic is built around **raw craft over polish**. Nothing is decorative for its own sake. The visual language echoes the curriculum's philosophy: you build the thing from math before any framework loads. The brand communicates *rigour, linearity, and completeness* — a spine, not a buffet.

### Brand Voice
- Terse, precise, declarative.
- Numbers do heavy lifting: `473 lessons. 20 phases.` not "a comprehensive course."
- No marketing adjectives. No superlatives.
- Open source ethos: free forever, no paywall, no signup.

### Wordmark
```
AI / FROM SCRATCH
```
- Rendered as monospace or near-monospace type.
- The `/` separator acts as a namespace operator — technical shorthand, not decorative.
- Appears top-left in the nav across all pages.

---

## 2. Color System

The site uses a **high-contrast dark-mode-first** palette. All values are approximate — inferred from the visual aesthetic and the `og-image.png`.

| Token | Role | Value (approx.) |
|---|---|---|
| `--bg` | Page background | `#0a0a0a` (near-black) |
| `--surface` | Card / phase block background | `#111111` |
| `--border` | Dividers, rule lines | `#1f1f1f` or `#222` |
| `--text-primary` | Body copy | `#e8e8e8` |
| `--text-secondary` | Metadata, captions, labels | `#888888` |
| `--accent` | Links, CTA, active state | `#f0f0f0` or white |
| `--status-complete` | Completed lesson indicator | green-tinted (e.g. `#22c55e`) |
| `--status-inprogress` | In-progress lesson indicator | amber/yellow (e.g. `#f59e0b`) |
| `--status-planned` | Planned lesson indicator | muted grey (`#444`) |
| `--code-bg` | Inline code / git block | `#161616` |
| `--code-text` | Code text | `#a8a8a8` or light mint |

**No gradients. No decorative color.** Color is reserved strictly for semantic state: progress, status, interactivity.

---

## 3. Typography

### Scale Philosophy
Typographic scale is tight and utilitarian. Large display text is used exactly once (the hero `<h1>`). Everything else is small and precise.

### Typeface Choices
| Use | Face | Style |
|---|---|---|
| Display / Hero H1 | Serif or slab-serif, or a monospace display | Heavy weight, high contrast |
| Nav / labels / metadata | Monospace (e.g. `JetBrains Mono`, `IBM Plex Mono`) | Regular, all-caps where used as labels |
| Body copy | System sans or humanist sans (e.g. `Söhne`, `Geist`, or `Inter` as fallback) | Regular, 16–18px |
| Code blocks | Monospace | Regular, 13–14px |

### Scale (desktop)
| Element | Size | Weight | Notes |
|---|---|---|---|
| `<h1>` Hero | 56–72px | 700–900 | Line-break intentional: `AI Engineering` / `from Scratch` |
| `<h2>` Section | 20–24px | 600 | All caps or small caps variant |
| Body | 16–18px | 400 | Comfortable line-height ~1.65 |
| Meta / label | 11–13px | 400–500 | `letter-spacing: 0.08em` |
| Code | 13–14px | 400 | Monospace |
| Phase counter | 11px | 500 | `FIG_000 · curriculum v1.0` — colophon-style tag |

### Heading Rendering
The H1 splits deliberately across two lines:
```
AI Engineering
from Scratch
```
The second line may be indented or offset to create visual rhythm — a typographic grid-break.

---

## 4. Layout & Grid

### Page Structure
```
┌─────────────────────────────────────────┐
│  NAV  [logo]    [Contents][Catalog]…    │
├─────────────────────────────────────────┤
│                                         │
│  HERO                                   │
│  ┌────────────────────────────────┐     │
│  │  FIG_000 · curriculum v1.0 tag │     │
│  │  H1: AI Engineering            │     │
│  │      from Scratch              │     │
│  │  Subhead: 473 lessons...       │     │
│  │  Author line                   │     │
│  │  [GitHub CTA]  [Follow]        │     │
│  └────────────────────────────────┘     │
│                                         │
│  EDITORIAL BLOCK: "How this works"      │
│  ┌────────────────────────────────┐     │
│  │  Long-form prose               │     │
│  └────────────────────────────────┘     │
│                                         │
│  PROGRESS DASHBOARD                     │
│  ┌──────────┬──────────┬──────────┐    │
│  │ Lessons  │ Phases   │Languages │    │
│  └──────────┴──────────┴──────────┘    │
│                                         │
│  CURRICULUM ACCORDION (20 phases)       │
│  ┌──────────────────────────────────┐  │
│  │ ▶ Phase 01 — Linear Algebra      │  │
│  │ ▶ Phase 02 — Calculus & Prob.    │  │
│  │   …                              │  │
│  └──────────────────────────────────┘  │
│                                         │
│  COLOPHON / FOOTER                      │
│  git clone block + links               │
└─────────────────────────────────────────┘
```

### Column System
- Max content width: `780px–900px` (readable single-column prose).
- No multi-column grid for body content — intentionally **single spine**.
- Padding: `24–48px` horizontal on desktop; `16–20px` on mobile.
- The curriculum list breaks into an accordion that fills full width.

---

## 5. Navigation

### Top Nav
```
AI / FROM SCRATCH          [Contents] [Catalog] [Roadmap] [Glossary] […]
```
- Sticky or static — likely static (no scrolling overhead on a content-dense page).
- `[…]` expands or links to the GitHub repo.
- **`N`** badge in the top-right — appears to be a notification or "New" indicator. Monospaced. May represent a changelog count.
- No hamburger menu on desktop. On mobile, collapses to icon.
- Active page tab is visually distinguished (underline or weight).

### In-page Anchors
- "Skip to content" link for accessibility (`#main`).
- `#contents` anchor for the curriculum section.

---

## 6. Interactive Components

### 6.1 Progress Dashboard
Three stat bars rendered side by side:
```
Finished Lessons  [████░░░░░] 0 / 0
Phases            [████░░░░░] 0 / 0
Languages         [████████] 4
Glossary Terms    [···]
```
- Bar style: thin horizontal progress bars, monochrome fill.
- Numbers appear inline or below the bar.
- Progress is read from `localStorage` — browser-only, no server.
- A **"Reset progress"** button (modal-triggered by `×` icon) clears stored state.

### 6.2 Curriculum Accordion
- 20 phase rows, each expandable.
- Each row shows: Phase number, Phase name, status indicator dot.
- Expanded state reveals all lessons in that phase as a flat list.
- Status legend: `● Complete  ● In progress  ● Planned`
- Clicking a lesson may toggle completion state (stored locally).

### 6.3 Catalog Page (`catalog.html`)
Full searchable, filterable table:
- **Filters**: Phase (dropdown), Status (Complete / Planned)
- **Table columns**: Phase, Lesson name, Type, Language, Status
- Language tags: `Python`, `TypeScript`, `Rust`, `Julia` — rendered as small inline badges.

### 6.4 Roadmap Page (`prereqs.html`)
Interactive prerequisite graph:
- Nodes = phases, edges = dependencies.
- Click a node → highlights prereqs (upstream) and unlocks (downstream).
- Status colours match the global status system.
- Scrollable horizontally (`↔ Scroll to explore`).
- Clear selection button (`✕`).

### 6.5 Code Block (Colophon)
```bash
git clone https://github.com/rohitg00/ai-engineering-from-scratch.git
```
- Single-line code block with a **copy button** (`cp` label).
- Monospace, dark background, subtle border.

---

## 7. Status System

Used consistently across the accordion, catalog, and roadmap:

| State | Visual | Meaning |
|---|---|---|
| `Complete` | Filled green dot / row | Math, code, and test all written |
| `In progress` | Filled amber dot / row | Being actively developed |
| `Planned` | Hollow or grey dot / row | Scheduled, not yet started |

The status legend appears inline near the curriculum section header as three labelled dots.

---

## 8. Page Inventory

| Page | URL | Purpose |
|---|---|---|
| Home | `/index.html` | Hero + philosophy + progress + accordion curriculum |
| Catalog | `/catalog.html` | Filterable lesson table (all 473) |
| Roadmap | `/prereqs.html` | Interactive phase dependency graph |
| Glossary | `/glossary.html` | Term definitions |
| GitHub | external | Full source, lesson files, runnable code |

---

## 9. Content Architecture

### Curriculum Data Model (inferred)
Each lesson has:
```json
{
  "phase": 1,
  "phase_name": "Linear Algebra",
  "lesson_id": "01.03",
  "lesson_name": "Matrix Multiplication",
  "type": "derivation | implementation | test",
  "language": "Python | TypeScript | Rust | Julia",
  "status": "complete | in_progress | planned"
}
```

### State Management
- All progress stored in **`localStorage`** (browser-only).
- No account system, no server-side tracking.
- Reset clears all stored keys.
- `N` badge in nav may reflect recently added lessons (could be a local count or hardcoded).

---

## 10. Motion & Interaction Design

### Accordion
- Expand/collapse with a smooth `max-height` CSS transition (~200ms ease).
- Chevron or `▶` rotates 90° on expand.

### Progress Bars
- Bars animate from 0 → current value on page load.
- Duration: ~600ms, ease-out.

### Roadmap Graph
- Node hover: highlight + scale pulse.
- Click: fade non-selected nodes to 20% opacity; selected + connected nodes full opacity.
- Transition: ~150ms.

### General
- No scroll-triggered animations.
- No parallax.
- Hover states on links: colour shift or underline reveal.
- All motion respects `prefers-reduced-motion`.

---

## 11. Footer / Colophon

```
The entire curriculum is on GitHub. Clone it, fork it, learn at your own pace.
No paywall, no signup. Every lesson has runnable code in Python, TypeScript,
Rust, or Julia, depending on what fits the concept best.

git clone https://github.com/rohitg00/ai-engineering-from-scratch.git  [cp]

© 2026 · open source · free forever

[GitHub] [Catalog] [Glossary] [Report]
```

- Footer links are minimal and functional.
- The colophon block is editorial in tone — explains the project without selling it.
- Copyright line reinforces the free/open ethos.

---

## 12. Accessibility

- `Skip to content` link at the top.
- Semantic HTML throughout (nav, main, section, h1–h3 hierarchy).
- Status communicated via both colour and text label (not colour-only).
- Keyboard navigable accordion.
- `aria-expanded` on accordion toggles.
- `prefers-reduced-motion` respected for transitions.

---

## 13. Performance Constraints

- Static HTML — no build step, no framework.
- JavaScript: minimal, vanilla. Used for accordion, progress tracking, graph rendering.
- All progress data in `localStorage` — zero network requests for state.
- Roadmap graph is likely SVG + D3.js or hand-rolled canvas.
- Fonts loaded via `@font-face` or a CDN with `font-display: swap`.
- Target: < 200kb total page weight on index.

---

## 14. Tone & Writing Patterns

| Pattern | Example |
|---|---|
| Stat-first headlines | `473 lessons. 20 phases.` |
| No filler words | "No five-minute videos, no copy-paste deploys, no hand-holding." |
| Technical precision | "Backprop. Tokenizer. Attention. Agent loop." — fragments, not sentences |
| Anti-marketing | "By the time PyTorch shows up, you already know what it's doing under the hood." |
| Time-honesty | "Each one ships when its math, code, and test are all written." |

The writing treats the reader as a peer engineer, not a student to be sold to.

---

## 15. What to Preserve in a Redesign

1. **Single-column spine** — the linear layout mirrors the linear curriculum.
2. **Monochrome + semantic colour** — don't introduce decorative colour.
3. **Terse copy** — the voice is the brand.
4. **Browser-local progress** — privacy-respecting, zero signup.
5. **Status system consistency** — same dots, same colours, across all three views.
6. **The `AI / FROM SCRATCH` wordmark** — the `/` as namespace operator is distinctive.
7. **Code block in footer** — the `git clone` as the primary CTA is a strong signal of the audience.