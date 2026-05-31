Font for headings: //use this only
@import url('https://fonts.googleapis.com/css2?family=Jersey+10&display=swap');
</style>

# design.md — arjun713.dev
> Aesthetic: **Brutalist Terminal / Hacker Editorial**  
> Framework: Next.js 14 (App Router) + Tailwind CSS + Framer Motion  
> Inspired by: MGD portfolio — black/white high contrast, monospace-heavy, single electric accent, grid crosshairs, terminal UI motifs

---

## 1. Core Aesthetic Direction

**Identity**: This is not a "pretty" portfolio. It is a technical artifact — dense, precise, intentional. Every design decision should say *"I built this, I know exactly what I'm doing."*

**The one thing people will remember**: A full-viewport terminal hero that types out your identity character-by-character, with a blinking cursor. No images, no gradients, no stock art. Just text and structure.

**Tone**: Industrial utilitarian. Newspapers printed on circuit boards. The kind of UI that feels like it was shipped by someone who compiles their own kernel.

---

## 2. Color System

```css
:root {
  /* Base — near-black, not pure black (avoids harshness) */
  --color-bg:           #0A0A0A;
  --color-bg-surface:   #111111;
  --color-bg-card:      #151515;
  --color-bg-code:      #0D0D0D;

  /* Text */
  --color-text-primary:   #F0EDE6;   /* warm off-white, not pure white */
  --color-text-secondary: #888880;   /* muted — labels, captions */
  --color-text-dim:       #444440;   /* very muted — decorative, grid labels */

  /* THE accent — single electric blue (matches reference exactly) */
  --color-accent:         #0066FF;
  --color-accent-dim:     #003999;
  --color-accent-glow:    rgba(0, 102, 255, 0.15);

  /* Borders */
  --color-border:         #222220;   /* default border — very subtle */
  --color-border-strong:  #333330;   /* hover, focus borders */
  --color-border-accent:  #0066FF;   /* accent borders, active states */

  /* Semantic (use sparingly) */
  --color-success:  #00CC66;
  --color-warning:  #FFAA00;
  --color-danger:   #FF3333;

  /* Terminal green (for code/terminal UI blocks only) */
  --color-terminal-green: #00FF88;
  --color-terminal-cursor: #F0EDE6;
}
```

**Rule**: Never use gradients on backgrounds. Gradients are allowed only on text (`background-clip: text`) for the hero tagline accent words. All surfaces are flat.

**Dark mode only.** No light mode toggle. The design doesn't exist in light mode.

---

## 3. Typography

### Font Stack

```css
/* Display — brutalist condensed, used for hero name + section headings */
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');

/* Mono — used for EVERYTHING else: body, labels, nav, cards */
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&display=swap');

/* Alternate mono for code blocks (distinct from body mono) */
@import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@300;400;500&display=swap');
```

| Role | Font | Weight | Size | Usage |
|---|---|---|---|---|
| Hero name | Bebas Neue | 400 | clamp(72px, 10vw, 140px) | `.hero-name` — your full name in massive display |
| Section headings | Bebas Neue | 400 | 48–64px | `FEATURED PROJECTS_`, `ABOUT ME_` etc. |
| Body / UI text | JetBrains Mono | 400 | 14–15px | All prose, labels, nav links, card content |
| Emphasis / bold | JetBrains Mono | 700 | same | Key numbers, accent text |
| Sub-labels | JetBrains Mono | 300 | 11–12px | `// comments`, section indexes (01, 02...) |
| Code blocks | Fira Code | 400 | 13px | Terminal UI, inline code snippets |
| Tagline accent | JetBrains Mono | 500 | 16–18px | `> AI ENGINEER & OPEN SOURCE BUILDER` |

### Typography Rules

- **Letter-spacing**: All Bebas Neue headings get `letter-spacing: 0.02em`
- **Line-height**: Body text `1.7`, headings `0.95` (tight, punchy)
- **Section heading pattern**: ALL CAPS + trailing underscore → `EXPERIENCE_`
- **Section index pattern**: `01`, `02`, `03` in `--color-text-dim`, `font-size: 11px`, above each section heading
- **No sentence case** anywhere in headings — everything is UPPERCASE or all lowercase (`> problem_solver`)
- **Underscore cursor**: Append `_` to major headings as a static terminal cursor decoration

---

## 4. Grid & Layout System

### Base Grid
```css
.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 48px;        /* desktop */
  /* 24px mobile, 32px tablet */
}

.grid-12 {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1px;               /* 1px gap = visible grid lines, not gutters */
}
```

**Critical layout detail**: The 1px gap between grid cells creates visible grid lines — this IS the design. Don't add extra gutters. The grid itself is the aesthetic.

### Crosshair Decoration System
Every section corner gets a crosshair marker (like the `+` symbols in the reference):

```css
/* Applied to section wrappers */
.section-crosshair {
  position: relative;
}
.section-crosshair::before,
.section-crosshair::after {
  content: '+';
  position: absolute;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--color-text-dim);
  line-height: 1;
}
.section-crosshair::before { top: -6px; left: -6px; }
.section-crosshair::after  { top: -6px; right: -6px; }
```

Add companion `::before`/`::after` on a child for bottom corners. These crosshairs appear on all major sections and cards.

### Section Heights
| Section | Height |
|---|---|
| Hero | `100vh` |
| About | `auto` (min `600px`) |
| Projects | `auto` |
| Experience | `auto` |
| Skills | `auto` |
| Contact | `min-height: 80vh` |

---

## 5. Section-by-Section Specifications

### 5.1 Navigation

```
[ARJUN713]    ABOUT   PROJECTS   EXPERIENCE   SKILLS   CONTACT    [OPEN TO WORK ▸]
```

- Fixed top, full-width, `border-bottom: 1px solid var(--color-border)`
- `background: rgba(10,10,10,0.92)` with `backdrop-filter: blur(8px)`
- Logo: `ARJUN713` in JetBrains Mono 700, 14px
- Nav links: JetBrains Mono 400, 13px, UPPERCASE, `letter-spacing: 0.1em`
- CTA badge: `OPEN TO WORK` — `border: 1px solid var(--color-accent)`, `color: var(--color-accent)`, no fill, 12px mono, hover fills with accent
- Height: `56px`
- Active state: `color: var(--color-accent)` + `border-bottom: 1px solid var(--color-accent)`

---

### 5.2 Hero Section

**Layout**: Two-column, 60/40 split  
**Left**: Name + role list + tagline + email  
**Right**: Animated terminal window (the `whoami` block)

#### Left column copy:
```
> AI ENGINEER & OPEN SOURCE BUILDER          ← 12px, accent color, mono

ARJUN                                         ← Bebas Neue, ~120px
713_                                          ← same, accent "713" optional

01  AI ENGINEER                               ← 11px dim, 16px primary
02  OPEN SOURCE CONTRIBUTOR
03  RAG SYSTEMS BUILDER

> Building retrieval systems, LLM evaluation  ← 14px mono, secondary color
  pipelines, and AI tooling for the
  open-source ecosystem.

root@arjun713:~$  ▌                           ← blinking cursor, terminal green
```

#### Right column — Terminal window component:
```
┌─────────────────────────────────────┐
│  ● ● ●    ~/arjun713               │  ← fake macOS traffic lights
├─────────────────────────────────────┤
│ $ whoami                            │
│ > arjun_gd                          │
│ > ai_engineer                       │
│ > gsoc_contributor                  │
│ > open_source_builder               │
│                                     │
│ $ cat skills.txt                    │
│ > python                            │
│ > faiss                             │
│ > deepeval                          │
│ > networkx                          │
│ > presidio                          │
│ > next.js                           │
│ > java                              │
└─────────────────────────────────────┘
```

- Terminal bg: `var(--color-bg-code)`, `border: 1px solid var(--color-border-strong)`
- Text: `var(--color-terminal-green)` for `>` prefixed lines, `var(--color-text-secondary)` for `$` commands
- Typing animation: Framer Motion `useAnimate` — character-by-character, 30ms delay per char
- Traffic lights: 3 circles, `#FF5F57`, `#FFBD2E`, `#28CA41`, `width: 12px`
- Font: Fira Code 13px

#### Bottom of hero:
```
↓ SCROLL TO EXPLORE    [progress bar showing page scroll %]
```

---

### 5.3 About Section

**Layout**: Two-column, 50/50  
**Left**: About text + info cards (Education, Focus Areas, Location)  
**Right**: Blueprint-style brain/network SVG diagram (the wireframe head from reference — replace with a circuit/graph visualization)

#### Info cards (bottom of left column):
```
┌─────────────────┐  ┌──────────────────┐  ┌─────────────────┐
│ 🎓 EDUCATION    │  │ ⚡ FOCUS AREAS   │  │ 📍 LOCATION     │
│                 │  │                  │  │                  │
│ B.E. Computer   │  │ AI Engineering   │  │ India            │
│ Science         │  │ MLOps            │  │ Mumbai           │
│ [College Name]  │  │ RAG Systems      │  │                  │
│                 │  │ Open Source      │  │ TIMEZONE         │
└─────────────────┘  └──────────────────┘  │ IST (UTC +5:30)  │
                                            └─────────────────┘
```

Card style: `border: 1px solid var(--color-border)`, `background: var(--color-bg-card)`, crosshair corners

#### Right column — Replace the wireframe head with:
A Node-graph SVG animation showing plugin relationships (NetworkX-style) — dots connected by lines, animated with a slow pulse. Labels: `RAG`, `FAISS`, `JENKINS`, `DEEPEVAL`, `PRESIDIO` at node positions. This is directly on-brand for your actual project.

```css
/* Node style */
.graph-node {
  fill: none;
  stroke: var(--color-accent);
  stroke-width: 1px;
  r: 4px;
  animation: pulse 3s ease-in-out infinite;
}
.graph-edge {
  stroke: var(--color-border-strong);
  stroke-width: 0.5px;
  stroke-dasharray: 4 4;
  animation: dash 20s linear infinite;
}
```

---

### 5.4 Projects Section

**Header**: `FEATURED PROJECTS_` + `VIEW ALL PROJECTS →` right-aligned

**Layout**: 2-column card grid

#### Project card anatomy:
```
┌────────────────────────────────────────────────┐
│ 01                              [AI] [GSOC]    │  ← index + tags
│                                                │
│ JENKINS AI CHATBOT PLUGIN ⟶                   │  ← project name, hover→accent
│                                                │
│ RAG chatbot indexing 2,049 Jenkins plugins.    │  ← 2-line description
│ LLM-as-a-Judge eval pipeline. PII sanitization │
│                                                │
│ TECH STACK                                     │  ← 11px dim label
│ [Python] [FAISS] [DeepEval] [Presidio] [Java]  │  ← pill tags
│                                                │
│ VIEW PROJECT →                                 │  ← bottom link
└────────────────────────────────────────────────┘
```

- Card bg: `var(--color-bg-card)`
- Border: `1px solid var(--color-border)`, hover → `1px solid var(--color-border-accent)`
- Project name: Bebas Neue 32px, hover → `color: var(--color-accent)` + `translateX(4px)` transition
- Tags: `background: var(--color-bg-surface)`, `border: 1px solid var(--color-border)`, JetBrains Mono 11px
- GSoC badge: `color: var(--color-accent)`, `border-color: var(--color-accent)`
- Active/featured project: add `border-left: 3px solid var(--color-accent)`
- Hover state: card gets `box-shadow: inset 0 0 0 1px var(--color-accent)`

**Framer Motion**: `whileHover={{ y: -4 }}` on each card, `staggerChildren: 0.1` on container entrance

---

### 5.5 Experience Section

**Layout**: Left 40% (title + timeline) / Right 60% (terminal-style career log)

#### Timeline component:
```
  GSoC 2026          2024–Present        2023–Present
  @ Jenkins          Open Source         Personal Projects
  ──────────         Contributor         AI + DevOps
  [ACTIVE]           [ONGOING]           [ONGOING]
```

- Timeline: horizontal dots connected by a `1px solid var(--color-border-strong)` line
- Active dot: `background: var(--color-accent)`, `box-shadow: 0 0 8px var(--color-accent)`
- Labels: JetBrains Mono 12px
- Status badges: `ACTIVE` → accent border + accent text; `ONGOING` → border only

#### Right column — Terminal career log:
```
$ career.log
> passion.commit()
> curiosity.push()
> impact.merge()

while (learning) {
  build();
  break_things();
  fix_things();
  share_knowledge();
}

> exit.success()
```

Font: Fira Code, colors cycling through terminal green for function names, secondary for punctuation

---

### 5.6 Skills Section

**Header**: `TECH STACK_` + `ALWAYS EXPLORING. ALWAYS BUILDING.` right-aligned in dim

**Layout**: 5-column grid  
Columns: `LANGUAGES` / `AI / ML` / `DEVOPS` / `WEB STACK` / `TOOLS`

Each column:
```
⬡ AI / ML               ← Tabler icon + 11px label in accent

> RAG Pipelines
> FAISS
> DeepEval
> LLM-as-a-Judge
> Presidio
> NetworkX
> Ollama
> Mistral GGUF
```

- Column headers: accent color, 11px uppercase
- Items: `> item` format, JetBrains Mono 13px, secondary color, hover → primary + accent `>`
- Dividers: `1px solid var(--color-border)` between columns
- Bottom: full-width thin progress bar `───────────────────── 100%` in dim

---

### 5.7 Contact Section

**Layout**: Left 50% (big heading + links) / Right 50% (terminal message form)

#### Left:
```
LET'S BUILD
SOMETHING
AMAZING_          ← "AMAZING_" in accent color
```
Bebas Neue, massive — clamp(48px, 6vw, 96px)

Below the heading:
```
Open to AI Engineering internships,
open source collaborations, and GSoC
discussions.

✉  arjun@arjun713.dev
🔗 linkedin.com/in/arjun713
⬡  github.com/arjun713
📍 Mumbai, India
```

#### Right — Terminal form:
```
┌─────────────────────────────────────────┐
│  DROP A MESSAGE                         │
├─────────────────────────────────────────┤
│  Name               Email               │
│  [Your Name    ]   [you@example.com ]  │
│                                         │
│  Message                                │
│  [Your message...                    ]  │
│  [                                   ]  │
│                                         │
│  [SEND MESSAGE →                     ]  │
├─────────────────────────────────────────┤
│ $ send_message --to arjun713           │
│ > message_sent.success                  │
└─────────────────────────────────────────┘
```

Form inputs: `background: transparent`, `border: none`, `border-bottom: 1px solid var(--color-border-strong)`, JetBrains Mono 13px — they look like terminal input fields  
Submit button: full-width, `background: var(--color-accent)`, `color: #000`, `font-family: mono`, `font-weight: 700`, hover → `background: #fff`, `color: #000`

---

### 5.8 Footer

**Layout**: 4-column
```
[ARJUN713]                    [NAVIGATION]    [CONNECT]      [CURRENTLY]
AI ENGINEER.                  About Me        GitHub         > Building
OPEN SOURCE BUILDER.          Projects        LinkedIn         (GSoC Plugin)
RAG SYSTEMS.                  Experience      Email          > Learning
                              Skills          Twitter          (MLOps)
Building retrieval systems    Contact                        > Contributing
for open-source infra.                                       > Documenting

root@arjun713:~$ ▌

[right side: </CODE> badge in accent]

© 2026 Arjun. All rights reserved.     ← full-width border-top, dim text 11px
```

---

## 6. Animation & Motion Spec

All animations use **Framer Motion**. Install: `npm install framer-motion`

### Page Load Sequence (staggered, first render only)
```
0ms    → Nav fades in (opacity 0→1, y: -10→0, duration: 400ms)
200ms  → Hero tagline line types in (character by character)
600ms  → Hero name slides in from left (x: -40→0, duration: 600ms, ease: [0.16, 1, 0.3, 1])
900ms  → Role list items stagger in (staggerChildren: 0.1)
1200ms → Terminal window fades + scales in (scale: 0.96→1, opacity: 0→1)
1600ms → Scroll indicator appears
```

### Scroll Animations (use Framer Motion `whileInView`)
```js
const fadeUpVariant = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
}
// Apply to every section heading and card
```

### Hover States
| Element | Hover behavior |
|---|---|
| Nav links | `color: var(--color-accent)`, `translateY(-1px)` |
| Project cards | `translateY(-4px)`, border → accent, 200ms |
| Skill items | `>` turns accent color, `translateX(4px)` |
| Contact links | underline slides in from left (pseudo-element) |
| CTA button | background fills, scale(1.02) |

### Terminal Typing Effect
```js
// Use a custom hook
function useTypewriter(text, speed = 30, delay = 0) {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => {
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i));
        i++;
        if (i > text.length) clearInterval(interval);
      }, speed);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, speed, delay]);
  return displayed;
}
```

### Cursor Blink
```css
@keyframes blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
}
.cursor {
  display: inline-block;
  width: 8px;
  height: 16px;
  background: var(--color-terminal-cursor);
  animation: blink 1s step-end infinite;
  vertical-align: middle;
  margin-left: 2px;
}
```

---

## 7. Micro-Details & Texture

### Noise texture overlay (subtle, applied to `body`)
```css
body::after {
  content: '';
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9999;
  opacity: 0.025;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  background-size: 200px;
}
```

### Scanline effect (hero section only)
```css
.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 0, 0, 0.03) 2px,
    rgba(0, 0, 0, 0.03) 4px
  );
  pointer-events: none;
  z-index: 1;
}
```

### Custom cursor
```css
* { cursor: none; }

.cursor-dot {
  position: fixed;
  width: 6px; height: 6px;
  background: var(--color-accent);
  border-radius: 50%;
  pointer-events: none;
  z-index: 99999;
  transform: translate(-50%, -50%);
  transition: transform 0.1s;
}
.cursor-ring {
  position: fixed;
  width: 32px; height: 32px;
  border: 1px solid var(--color-accent);
  border-radius: 50%;
  pointer-events: none;
  z-index: 99998;
  transform: translate(-50%, -50%);
  transition: transform 0.15s ease, width 0.2s, height 0.2s;
}
/* On hover over links/buttons */
.cursor-ring.hover { width: 48px; height: 48px; border-color: var(--color-text-primary); }
```

### Border decorations
All major section wrappers get:
- `border-top: 1px solid var(--color-border)`
- Crosshair `+` markers at corners (see section 4)
- A dim section counter: `// 01`, `// 02` in the top-left corner, 11px

---

## 8. Tailwind Config

```js
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#0A0A0A',
          surface: '#111111',
          card: '#151515',
          code: '#0D0D0D',
        },
        accent: {
          DEFAULT: '#0066FF',
          dim: '#003999',
        },
        text: {
          primary: '#F0EDE6',
          secondary: '#888880',
          dim: '#444440',
        },
        border: {
          DEFAULT: '#222220',
          strong: '#333330',
          accent: '#0066FF',
        },
        terminal: {
          green: '#00FF88',
        }
      },
      fontFamily: {
        display: ['Bebas Neue', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        code: ['Fira Code', 'monospace'],
      },
      fontSize: {
        hero: 'clamp(72px, 10vw, 140px)',
        section: 'clamp(36px, 5vw, 64px)',
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        dash: 'dash 20s linear infinite',
        pulse-slow: 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        dash: {
          to: { 'stroke-dashoffset': '-100' },
        },
      },
    },
  },
  plugins: [],
}
```

---

## 9. File Structure (Next.js App Router)

```
arjun713.dev/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata, cursor
│   ├── page.tsx            # Home — all sections composed here
│   ├── globals.css         # CSS variables, base resets, noise/scanline
│   └── favicon.ico
├── components/
│   ├── layout/
│   │   ├── Nav.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Skills.tsx
│   │   └── Contact.tsx
│   ├── ui/
│   │   ├── TerminalWindow.tsx    # Reusable terminal box
│   │   ├── ProjectCard.tsx
│   │   ├── CrosshairSection.tsx  # Section wrapper with + markers
│   │   ├── TypewriterText.tsx    # useTypewriter hook + render
│   │   ├── CursorDot.tsx         # Custom cursor component
│   │   ├── SkillColumn.tsx
│   │   └── TimelineItem.tsx
│   └── graphics/
│       └── NetworkGraph.tsx      # Animated SVG plugin graph (About section)
├── lib/
│   ├── data/
│   │   ├── projects.ts     # Project data array
│   │   ├── skills.ts       # Skills grouped by category
│   │   └── experience.ts
│   └── hooks/
│       ├── useTypewriter.ts
│       ├── useCursor.ts
│       └── useScrollProgress.ts
├── public/
│   └── (no images — design is text-only)
├── tailwind.config.js
├── next.config.js
└── package.json
```

---

## 10. Dependencies

```json
{
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "framer-motion": "^11.0.0"
  },
  "devDependencies": {
    "typescript": "^5.4.0",
    "@types/react": "^18.3.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0"
  }
}
```

Zero other UI libraries. No shadcn, no Radix, no Headless UI. Every component is custom — that's part of the point.

---

## 11. Performance Rules

- Fonts loaded via `next/font/google` with `display: swap` — never via `@import` in CSS
- All Framer Motion animations use `will-change: transform` only during animation (set + unset via JS)
- `NetworkGraph.tsx` uses `requestAnimationFrame` for the pulse animation, not CSS (GPU compositing)
- No images — design is purely typographic and SVG-based. Initial LCP is text, which is instant
- `next/image` not needed. If a profile photo is ever added, use it then
- Tailwind `purge` in production removes unused classes — keep class names static (no dynamic string concatenation)
- Contact form: use [Resend](https://resend.com) or [Formspree](https://formspree.io) for backend — no custom API route needed

---

## 12. Responsive Breakpoints

```css
/* Mobile first */
/* sm: 640px  — single column everything */
/* md: 768px  — 2 col starts for projects */
/* lg: 1024px — full desktop layout */
/* xl: 1280px — max-width container active */
```

| Section | Mobile | Desktop |
|---|---|---|
| Hero | Single column, name stacks, terminal below | 60/40 split |
| About | Single column, graph hidden | Two-column |
| Projects | 1 column cards | 2 column grid |
| Skills | 2-column grid (Language + AI stacked) | 5-column |
| Contact | Stacked (heading → form) | 50/50 split |

On mobile, Bebas Neue hero name: `clamp(56px, 15vw, 96px)`.

---

## 13. SEO Metadata (in `layout.tsx`)

```tsx
export const metadata = {
  title: 'Arjun | AI Engineer & GSoC 2026 Contributor',
  description:
    'AI Engineer building RAG pipelines, LLM evaluation systems, and open-source tools. GSoC 2026 contributor at Jenkins.',
  keywords: [
    'AI Engineer', 'RAG', 'FAISS', 'DeepEval', 'GSoC 2026', 'Jenkins',
    'MLOps', 'LLM evaluation', 'open source', 'arjun713'
  ],
  authors: [{ name: 'Arjun', url: 'https://arjun713.dev' }],
  openGraph: {
    title: 'Arjun | AI Engineer',
    description: 'GSoC 2026 @ Jenkins · Building RAG systems and LLM eval pipelines.',
    url: 'https://arjun713.dev',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arjun | AI Engineer & GSoC 2026',
  },
}
```

---

*Last updated: May 2026 · arjun713.dev*