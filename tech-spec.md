# Tech Spec — Ebaa Salah Butti Portfolio

## Dependencies

### Runtime

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | `^19.0` | UI framework |
| `react-dom` | `^19.0` | DOM renderer |
| `gsap` | `^3.12` | Animation engine (ScrollTrigger for entrances, timelines) |
| `lenis` | `^1.2` | Smooth scroll with inertia |

### Dev

| Package | Version | Purpose |
|---------|---------|---------|
| `vite` | `^6.0` | Build tool |
| `@vitejs/plugin-react` | `^4.0` | React fast-refresh for Vite |
| `tailwindcss` | `^4.0` | Utility-first CSS |
| `@tailwindcss/vite` | `^4.0` | Tailwind Vite integration |
| `typescript` | `^5.7` | Type checking |
| `@types/react` | `^19.0` | React type definitions |
| `@types/react-dom` | `^19.0` | ReactDOM type definitions |

### External (CDN / HTML)

Google Fonts loaded via `<link>` in `index.html`: Playfair Display 400/600, Inter 400/500/600, JetBrains Mono 400.

---

## Component Inventory

### Layout (shared / persistent)

| Component | Source | Notes |
|-----------|--------|-------|
| `Navigation` | Custom | Fixed top bar. Scroll-aware background transition (transparent → frosted ivory). Mobile hamburger → fullscreen overlay with staggered link fade-in. CTA button smooth-scrolls to Contact. |
| `Footer` | Custom | 3-column grid, navy background. Purely presentational. |

### Sections (page-level, one instance each)

| Component | Source | Notes |
|-----------|--------|-------|
| `HeroSection` | Custom | Full viewport. Hosts typing animation, headline/location deferred fade-in, scroll indicator. Engineering grid via CSS pseudo-element. |
| `AboutSection` | Custom | Two-column (55/45). Left: text. Right: Graduate Study card. |
| `EducationSection` | Custom | Dark background. Single centered card. |
| `ExperienceSection` | Custom | Two-column (35/65). Left: role summary with tenure pill. Right: timeline with gold vertical line + 2 items. |
| `SkillsSection` | Custom | Dark background. 3-column grid of SkillCards. |
| `ExtracurricularsSection` | Custom | Stacked InfoCards: Internships, Part-Time, Volunteering, Courses, Memberships. |
| `ContactSection` | Custom | Two-column (45/55). Left: contact info. Right: ContactForm. |

### Reusable Components

| Component | Source | Used By | Notes |
|-----------|--------|---------|-------|
| `SectionHeader` | Custom | All 6 content sections | Label + H2 heading + gold accent line. Parameterized for light/dark backgrounds. |
| `HeroTyping` | Custom | `HeroSection` | Self-typing "EBAA SALAH BUTTI" with blinking `\|` cursor. Pure React `useEffect` + `setInterval`. Triggers downstream entrance animations on completion. |
| `TimelineItem` | Custom | `ExperienceSection` | Dot + title + description. Positioned against parent timeline line. |
| `SkillCard` | Custom | `SkillsSection` | Icon circle + title + bullet list. |
| `InfoCard` | Custom | `ExtracurricularsSection` | Icon header + bordered content area. 5 instances with different interior layouts. |
| `ContactForm` | Custom | `ContactSection` | Formspree-integrated form with loading / success / error states. `fetch` POST to `https://formspree.io/f/xnnprkyy`. |
| `ScrollIndicator` | Custom | `HeroSection` | Animated vertical line + dot. CSS `@keyframes` only. |

---

## Animation Implementation

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| Self-typing hero text | React + CSS | `useEffect` with `setInterval(100ms)` appending chars. Blinking `\|` via CSS `@keyframes blink` on a `<span>`. On completion, set flag to trigger GSAP timeline for headline/location/scroll indicator. | Medium |
| Hero headline/location entrance | GSAP | Single GSAP timeline fired by typing completion flag. Three tweens: headline (opacity+y), location (opacity+y), scroll indicator (opacity). Sequential with small overlaps. | Low |
| Hero scroll indicator pulse | CSS | `@keyframes scrollPulse` — translateY + opacity. Pure CSS, infinite. Starts with `animation-play-state: paused`, activated by GSAP timeline. | Low |
| Section entrance pattern (label → heading → content) | GSAP + ScrollTrigger | `createScrollTrigger` utility: ScrollTrigger per section (`start: "top 80%"`). GSAP timeline with staggered tweens: label at 0s, heading at 0.1s, content items at 0.2s+ with 0.1s stagger. Reused across all 6 sections. | Medium |
| Gold accent line extension | GSAP + ScrollTrigger | Appended to each SectionHeader's timeline. `width: 0 → 80px`, delay 0.3s relative to section trigger. | Low |
| Nav background transition | GSAP + ScrollTrigger | ScrollTrigger on Hero section (`start: "bottom top+=80"`). Toggles nav class / inline styles for frosted background + border-bottom. | Low |
| Mobile nav overlay | GSAP | `gsap.to()` for overlay fade-in. `gsap.fromTo()` with `stagger: 0.08` for link items. Reverse on close. | Low |
| Education card entrance | GSAP + ScrollTrigger | Part of EducationSection's entrance timeline. Added `scale: 0.98 → 1` tween. | Low |
| Experience timeline line draw | GSAP + ScrollTrigger | `scaleY: 0 → 1`, `transform-origin: top`, within ExperienceSection entrance timeline. | Low |
| Experience timeline items stagger | GSAP + ScrollTrigger | `gsap.from()` with `stagger: 0.15` on timeline items, appended to section timeline. | Low |
| Skills cards stagger + icon pop | GSAP + ScrollTrigger | Cards: `gsap.from()` with `stagger: 0.12`. Icons: separate `gsap.from()` with `ease: "back.out(1.7)"`, `stagger: 0.12`, delay 0.3s. | Low |
| Contact columns slide-in | GSAP + ScrollTrigger | Left column items: `gsap.from()` x:-20, stagger 0.1. Right form: `gsap.from()` x:20. Both appended to ContactSection entrance timeline. | Low |
| Card hover states | CSS | `transition: all 300ms ease` on border-color, transform, box-shadow. Pure Tailwind/CSS, no JS. | Low |
| Nav link underline hover | CSS | `::after` pseudo-element, `transform: scaleX(0→1)`, `transform-origin: left`, `transition: 300ms ease`. Pure CSS. | Low |
| CTA button hover | CSS | Tailwind `transition-colors` / `hover:` utilities. | Low |
| Form submit button hover/active | CSS | Tailwind `transition-all` / `hover:` / `active:` utilities. | Low |
| Footer link hover | CSS | Color transition to Gold. | Low |

---

## State & Logic

### Hero Typing Orchestration

The typing animation is the page's critical path. A three-phase state machine in `HeroSection`:

1. **Typing phase** (`isTyping = true`): `HeroTyping` runs its interval. On completion, calls `onComplete` callback.
2. **Reveal phase** (`hasTyped = true`): Fires the GSAP timeline for headline + location + scroll indicator.
3. **Idle phase**: All hero elements visible. No further animation.

This is local state in `HeroSection`; no global store needed.

### Formspree Form State Machine

`ContactForm` manages its own submission lifecycle:

- `idle` → `submitting` (on submit): button shows "Sending...", `opacity: 0.7`
- `submitting` → `success` (on 200): form DOM replaced by success message
- `submitting` → `error` (on non-200): inline error message appears below form
- `error` → `idle` (on retry): user can submit again

Local `useState` only — no external state library.

### Lenis + GSAP ScrollTrigger Integration

Lenis must drive GSAP's ScrollTrigger ticker. On Lenis init, call `gsap.ticker.add((time) => lenis.raf(time * 1000))` and disable GSAP's lag smoothing (`gsap.ticker.lagSmoothing(0)`). This is a one-time setup in the Lenis initialization hook.

---

## Other Key Decisions

### No shadcn/ui Components

The design is fully bespoke with a specific visual language (sharp borders, custom hover behaviors, dark/light alternating backgrounds). No shadcn primitives map cleanly — custom Tailwind components are simpler and more precise.

### Formspree over @formspree/react

The design specifies custom loading/success/error UI states and a `fetch`-based integration. Using `@formspree/react` would add an unnecessary dependency when a simple `fetch` POST handles all requirements. The endpoint `https://formspree.io/f/xnnprkyy` is used directly.

### Single-Page Architecture

No routing library needed. Navigation uses `lenis.scrollTo()` with anchor offsets. One `App.tsx` composes all sections sequentially.

### CSS-Only Engineering Grid

The hero background grid is a CSS `repeating-linear-gradient` pattern on a `::before` pseudo-element. No canvas, SVG, or image assets required — keeps the project zero-asset.
