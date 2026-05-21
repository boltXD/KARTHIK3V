# Graph Report - .  (2026-05-09)

## Corpus Check
- Corpus is ~6,820 words - fits in a single context window. You may not need a graph.

## Summary
- 83 nodes · 104 edges · 28 communities detected
- Extraction: 79% EXTRACTED · 21% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Sensory Journey Sections|Sensory Journey Sections]]
- [[_COMMUNITY_Brand Narrative Core|Brand Narrative Core]]
- [[_COMMUNITY_Visual Identity Assets|Visual Identity Assets]]
- [[_COMMUNITY_Layout Shell & Purple Palette|Layout Shell & Purple Palette]]
- [[_COMMUNITY_Fragrance Philosophy System|Fragrance Philosophy System]]
- [[_COMMUNITY_Dev & Agent Config|Dev & Agent Config]]
- [[_COMMUNITY_Nav Scroll Behaviour|Nav Scroll Behaviour]]
- [[_COMMUNITY_Scroll Reveal Engine|Scroll Reveal Engine]]
- [[_COMMUNITY_Cinematic Experience|Cinematic Experience]]
- [[_COMMUNITY_Next.js Type Refs|Next.js Type Refs]]
- [[_COMMUNITY_Tailwind Config|Tailwind Config]]
- [[_COMMUNITY_Next.js Config|Next.js Config]]
- [[_COMMUNITY_Root Layout|Root Layout]]
- [[_COMMUNITY_Page Composition|Page Composition]]
- [[_COMMUNITY_Hero Component|Hero Component]]
- [[_COMMUNITY_PhaseAroma Component|PhaseAroma Component]]
- [[_COMMUNITY_Orchestrate Component|Orchestrate Component]]
- [[_COMMUNITY_SystemIntro Component|SystemIntro Component]]
- [[_COMMUNITY_UserTransformation Component|UserTransformation Component]]
- [[_COMMUNITY_Footer Component|Footer Component]]
- [[_COMMUNITY_MemoryConstants Component|MemoryConstants Component]]
- [[_COMMUNITY_PowerLine Component|PowerLine Component]]
- [[_COMMUNITY_Compositions Component|Compositions Component]]
- [[_COMMUNITY_CallToEntry Component|CallToEntry Component]]
- [[_COMMUNITY_Next.js Type References|Next.js Type References]]
- [[_COMMUNITY_Tailwind CSS Config|Tailwind CSS Config]]
- [[_COMMUNITY_Blink Animation|Blink Animation]]
- [[_COMMUNITY_Next.js Config File|Next.js Config File]]

## God Nodes (most connected - your core abstractions)
1. `Home Page (page.tsx)` - 14 edges
2. `.reveal CSS Scroll-Reveal Pattern` - 10 edges
3. `Memory Constants — Sensory Anchor Concept` - 10 edges
4. `Hero Component` - 8 edges
5. `Compositions Component` - 7 edges
6. `Orchestrate Component` - 7 edges
7. `3Love Brand Logo` - 6 edges
8. `Purple Design Palette` - 5 edges
9. `Syne Font Token` - 5 edges
10. `Nav Component` - 5 edges

## Surprising Connections (you probably didn't know these)
- `MemoryConstants Component` --references--> `Purple Deep #1A0533`  [INFERRED]
  src/components/MemoryConstants.tsx → tailwind.config.ts
- `Syne Google Font Loader` --implements--> `Syne Font Token`  [EXTRACTED]
  src/app/layout.tsx → tailwind.config.ts
- `Hero Component` --references--> `Syne Font Token`  [EXTRACTED]
  src/components/Hero.tsx → tailwind.config.ts
- `Nav Component` --references--> `Syne Font Token`  [EXTRACTED]
  src/components/Nav.tsx → tailwind.config.ts
- `Compositions Component` --references--> `Syne Font Token`  [EXTRACTED]
  src/components/Compositions.tsx → tailwind.config.ts

## Hyperedges (group relationships)
- **Scroll Reveal Animation System** — comp_revealinit, reveal_css_class, scroll_section_sequence [EXTRACTED 0.95]
- **Purple Brand Design System** — tailwind_purple_palette, tailwind_font_syne, tailwind_anim_float [EXTRACTED 0.90]
- **Brand Memory Narrative Core** — brand_memoryconstants_concept, brand_3versions, brand_narrative_system [INFERRED 0.85]

## Communities

### Community 0 - "Sensory Journey Sections"
Cohesion: 0.3
Nodes (12): Phase 1 — Aroma, CallToEntry Component, CinematicExp Component, MemoryConstants Component, PhaseAroma Component, PowerLine Component, RevealInit — Scroll Reveal System, Home Page (page.tsx) (+4 more)

### Community 1 - "Brand Narrative Core"
Cohesion: 0.22
Nodes (11): 3 Versions of Love — Core Concept, Brand Narrative — A System Not a Brand, User Transformation — 3 Phases, SystemIntro Component, UserTransformation Component, Inter Google Font Loader, Syne Google Font Loader, Site Metadata — 3love Memory Constants (+3 more)

### Community 2 - "Visual Identity Assets"
Cohesion: 0.24
Nodes (11): feTurbulence Fractal Noise Filter, Full-Bleed Noise Rectangle, Grain Noise SVG Asset, Film Grain / Texture Overlay Effect, Arrow / Chevron Letterform, 3Love Brand Logo, Black Background Color, Purple Brand Color (+3 more)

### Community 3 - "Layout Shell & Purple Palette"
Cohesion: 0.24
Nodes (10): Footer Component, Hero Component, Nav Component, Purple Deep #1A0533, Purple Pale #E0AAFF, Purple Primary #7B2FBE, Float Animation Keyframe, Glow Pulse Animation Keyframe (+2 more)

### Community 4 - "Fragrance Philosophy System"
Cohesion: 0.31
Nodes (10): Fragrance Orchestration Philosophy, Memory Constants — Sensory Anchor Concept, Compositions Component, Orchestrate Component, Base Notes — Permanence Tier, Heart Notes — Character Tier, Top Notes — Opening Tier, Product — ECHO Fragrance (+2 more)

### Community 5 - "Dev & Agent Config"
Cohesion: 0.5
Nodes (4): CLAUDE.md — Agent Communication Patterns, CLAUDE.md — Memory and Learning System, CLAUDE.md — Development Rules, CLAUDE.md — Swarm Configuration

### Community 6 - "Nav Scroll Behaviour"
Cohesion: 1.0
Nodes (0): 

### Community 7 - "Scroll Reveal Engine"
Cohesion: 1.0
Nodes (0): 

### Community 8 - "Cinematic Experience"
Cohesion: 1.0
Nodes (0): 

### Community 9 - "Next.js Type Refs"
Cohesion: 1.0
Nodes (0): 

### Community 10 - "Tailwind Config"
Cohesion: 1.0
Nodes (0): 

### Community 11 - "Next.js Config"
Cohesion: 1.0
Nodes (0): 

### Community 12 - "Root Layout"
Cohesion: 1.0
Nodes (0): 

### Community 13 - "Page Composition"
Cohesion: 1.0
Nodes (0): 

### Community 14 - "Hero Component"
Cohesion: 1.0
Nodes (0): 

### Community 15 - "PhaseAroma Component"
Cohesion: 1.0
Nodes (0): 

### Community 16 - "Orchestrate Component"
Cohesion: 1.0
Nodes (0): 

### Community 17 - "SystemIntro Component"
Cohesion: 1.0
Nodes (0): 

### Community 18 - "UserTransformation Component"
Cohesion: 1.0
Nodes (0): 

### Community 19 - "Footer Component"
Cohesion: 1.0
Nodes (0): 

### Community 20 - "MemoryConstants Component"
Cohesion: 1.0
Nodes (0): 

### Community 21 - "PowerLine Component"
Cohesion: 1.0
Nodes (0): 

### Community 22 - "Compositions Component"
Cohesion: 1.0
Nodes (0): 

### Community 23 - "CallToEntry Component"
Cohesion: 1.0
Nodes (0): 

### Community 24 - "Next.js Type References"
Cohesion: 1.0
Nodes (1): Next.js TypeScript References

### Community 25 - "Tailwind CSS Config"
Cohesion: 1.0
Nodes (1): Tailwind CSS Configuration

### Community 26 - "Blink Animation"
Cohesion: 1.0
Nodes (1): Blink Animation Keyframe

### Community 27 - "Next.js Config File"
Cohesion: 1.0
Nodes (1): Next.js Config

## Knowledge Gaps
- **15 isolated node(s):** `Next.js TypeScript References`, `Tailwind CSS Configuration`, `Float Animation Keyframe`, `Glow Pulse Animation Keyframe`, `Scroll Line Animation Keyframe` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **Thin community `Nav Scroll Behaviour`** (2 nodes): `onScroll()`, `Nav.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Scroll Reveal Engine`** (2 nodes): `RevealInit()`, `RevealInit.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Cinematic Experience`** (2 nodes): `CinematicExp()`, `CinematicExp.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Next.js Type Refs`** (1 nodes): `next-env.d.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Tailwind Config`** (1 nodes): `tailwind.config.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Next.js Config`** (1 nodes): `next.config.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Root Layout`** (1 nodes): `layout.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Page Composition`** (1 nodes): `page.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Hero Component`** (1 nodes): `Hero.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `PhaseAroma Component`** (1 nodes): `PhaseAroma.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Orchestrate Component`** (1 nodes): `Orchestrate.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `SystemIntro Component`** (1 nodes): `SystemIntro.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `UserTransformation Component`** (1 nodes): `UserTransformation.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Footer Component`** (1 nodes): `Footer.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `MemoryConstants Component`** (1 nodes): `MemoryConstants.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `PowerLine Component`** (1 nodes): `PowerLine.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Compositions Component`** (1 nodes): `Compositions.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `CallToEntry Component`** (1 nodes): `CallToEntry.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Next.js Type References`** (1 nodes): `Next.js TypeScript References`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Tailwind CSS Config`** (1 nodes): `Tailwind CSS Configuration`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Blink Animation`** (1 nodes): `Blink Animation Keyframe`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Next.js Config File`** (1 nodes): `Next.js Config`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Home Page (page.tsx)` connect `Sensory Journey Sections` to `Brand Narrative Core`, `Layout Shell & Purple Palette`, `Fragrance Philosophy System`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Why does `Hero Component` connect `Layout Shell & Purple Palette` to `Sensory Journey Sections`, `Brand Narrative Core`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Why does `Orchestrate Component` connect `Fragrance Philosophy System` to `Sensory Journey Sections`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Are the 9 inferred relationships involving `Memory Constants — Sensory Anchor Concept` (e.g. with `3 Versions of Love — Core Concept` and `Phase 1 — Aroma`) actually correct?**
  _`Memory Constants — Sensory Anchor Concept` has 9 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Next.js TypeScript References`, `Tailwind CSS Configuration`, `Float Animation Keyframe` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._