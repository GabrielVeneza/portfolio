---
name: Gabriel Oliveira — Portfolio
description: Category-standard developer portfolio; precise type and restraint, the work and the contact doing the talking.
colors:
  ink-ground: "oklch(0.165 0.012 260)"
  ink-surface: "oklch(0.205 0.013 260)"
  ink-surface-2: "oklch(0.245 0.014 260)"
  ink-line: "oklch(0.3 0.013 260)"
  ink-text: "oklch(0.94 0.006 260)"
  ink-text-2: "oklch(0.74 0.014 260)"
  ink-text-3: "oklch(0.62 0.014 260)"
  amber-accent: "oklch(0.8 0.135 68)"
  amber-accent-ink: "oklch(0.2 0.03 60)"
  amber-accent-soft: "oklch(0.8 0.135 68 / 0.12)"
  amber-spot: "oklch(0.8 0.12 68 / 0.07)"
  paper-ground: "oklch(0.985 0.003 260)"
  paper-surface: "oklch(0.962 0.004 260)"
  paper-surface-2: "oklch(0.935 0.005 260)"
  paper-line: "oklch(0.88 0.006 260)"
  paper-text: "oklch(0.2 0.015 260)"
  paper-text-2: "oklch(0.42 0.015 260)"
  paper-text-3: "oklch(0.5 0.014 260)"
  copper-accent: "oklch(0.55 0.16 48)"
  copper-accent-ink: "oklch(0.99 0.005 80)"
  copper-accent-soft: "oklch(0.55 0.16 48 / 0.1)"
  copper-spot: "oklch(0.7 0.13 60 / 0.08)"
  error-border: "oklch(0.65 0.19 25)"
  error-text-dark: "oklch(0.72 0.16 25)"
  error-text-light: "oklch(0.52 0.19 25)"
typography:
  display:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 4.4vw + 0.5rem, 3.75rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  headline-contact:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 2.5vw + 1rem, 2.5rem)"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  subhead:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1vw + 0.85rem, 1.375rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  title:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  body-lead:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    fontFeature: "'ss01'"
  label:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.65
  mono-meta:
    fontFamily: "'Geist Mono Variable', ui-monospace, 'SFMono-Regular', monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    letterSpacing: "0"
    fontFeature: "'tnum'"
  mono-tag:
    fontFamily: "'Geist Mono Variable', ui-monospace, 'SFMono-Regular', monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: "4px"
  md: "8px"
  pill: "999px"
spacing:
  xs: "0.4rem"
  sm: "0.75rem"
  md: "1.25rem"
  lg: "2rem"
  xl: "3rem"
  section: "clamp(5rem, 10vw, 8rem)"
  gutter: "clamp(1.25rem, 5vw, 6rem)"
components:
  button-primary:
    backgroundColor: "{colors.amber-accent}"
    textColor: "{colors.amber-accent-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 1.15rem"
    height: "2.875rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-text}"
    rounded: "{rounded.md}"
    padding: "0 1.15rem"
    height: "2.875rem"
  button-ghost-hover:
    backgroundColor: "{colors.ink-surface}"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink-text-2}"
    rounded: "{rounded.md}"
    size: "2.5rem"
  icon-button-hover:
    backgroundColor: "{colors.ink-surface}"
    textColor: "{colors.ink-text}"
  input:
    backgroundColor: "{colors.ink-surface}"
    textColor: "{colors.ink-text}"
    rounded: "{rounded.md}"
    padding: "0.7rem 0.9rem"
    height: "2.875rem"
  tag:
    backgroundColor: "{colors.ink-surface-2}"
    textColor: "{colors.ink-text-2}"
    typography: "{typography.mono-tag}"
    rounded: "{rounded.sm}"
    padding: "0.15rem 0.5rem"
  choice-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink-text-2}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 0.95rem"
    height: "2.5rem"
  choice-chip-selected:
    backgroundColor: "{colors.amber-accent-soft}"
    textColor: "{colors.ink-text}"
  project-card-hover:
    backgroundColor: "{colors.ink-surface}"
    rounded: "{rounded.md}"
    padding: "1.25rem"
  service-cell:
    backgroundColor: "{colors.ink-ground}"
    padding: "1.75rem 1.5rem"
---

# Design System: Gabriel Oliveira — Portfolio

## Overview

**Creative North Star: "The Quiet Canon"**

This is the category-standard developer portfolio, chosen on purpose and held to the craft bar of brittanychiang.com and leerob.com. Nothing in the system tries to be novel: a cool near-black ground, one grotesk family set with tight tracking, hairline borders, a single warm accent. The distinction is in precision, not invention: exact tracking per size, balanced headings, tabular mono for metadata, and motion that only ever rises and settles.

Density is calm and editorial. On desktop the page is two columns: a sticky identity column on the left (name, role, offer, two actions, scrollspy nav, socials) and a scrolling work column on the right that opens on a real project screenshot. On mobile it collapses into a single column under a blurred sticky top bar, with a WhatsApp pill appearing once the intro scrolls away. Light mode is an equal citizen with its own tuned values, not an inversion.

Rejected by the direction: gimmicks, neon glow, gradient blobs, glass cards.

**Key Characteristics:**
- Cool-tinted neutrals (hue 260) with one warm accent (amber in dark, copper in light).
- One family (Geist) for display and text; Geist Mono only for small metadata.
- Flat surfaces, hairline 1px borders, 8px radius; the only shadow is the focus halo.
- Real 16:10 project screenshots in a bordered frame.
- Motion: ease-out-quart, transform/opacity/clip only, off under reduced motion.

## Colors

A cool, nearly colorless neutral ladder carrying text and structure, with one warm accent reserved for action and state.

### Primary
- **Lantern Amber** (dark theme, `amber-accent`): primary button fill, active scrollspy rule, focus outline, project title on hover, text selection, link underline tint, input focus border. Its ink partner `amber-accent-ink` is the text on amber fills.
- **Fired Copper** (light theme, `copper-accent`): the same roles in light mode; darker and more saturated so white text on it holds contrast.
- **Accent Soft** (`amber-accent-soft` / `copper-accent-soft`): the 10-12% accent wash used only for the input focus halo and the selected choice chip.
- **Spot** (`amber-spot` / `copper-spot`): the 7-8% accent tint of the cursor-following spotlight; never used as a fill elsewhere.

### Neutral
- **Ink Ground / Paper Ground**: page background, and the fill of service cells so the hairline grid reads as lines.
- **Surface**: hover fill for project cards, archive rows, ghost and icon buttons; input background; form status panel.
- **Surface 2**: tag background and empty image-frame fill.
- **Line**: every border and divider (frames, table rules, form top rule, services grid, scrollbar thumb).
- **Text**: headings, names, labels, emphasized body.
- **Text 2**: default body copy (the body color is text-2, not text).
- **Text 3**: metadata, years, hints, placeholders, inactive nav, footer.

### Tertiary (status)
- **Error Red** (`error-border`, `error-text-dark`, `error-text-light`): invalid input border and field error text only. Not tokenized as a CSS custom property in the build; values are set directly.

### Named Rules
**The One Warm Voice Rule.** The accent appears only on actions, the active/current state, focus, and hover feedback. Never as a decorative fill, background panel, or illustration color.

**The Body-Is-Grey Rule.** Running copy sits in text-2; text (the brightest neutral) is reserved for headings, names, labels and emphasis, so hierarchy comes from value, not size.

## Typography

**Display Font:** Geist Variable (with ui-sans-serif, system-ui)
**Body Font:** Geist Variable (same family)
**Label/Mono Font:** Geist Mono Variable (with ui-monospace, SFMono-Regular)

**Character:** One neutral grotesk does everything, made precise by weight (400-700, with 650 as the house heading weight) and negative tracking that tightens as size grows. The mono is a metadata voice, never a display voice.

### Hierarchy
- **Display** (700, clamp 2.5-3.75rem, 1.0, -0.04em): the name as h1 in the intro column. Once per page.
- **Headline** (650, 1.75rem desktop, 1.15, -0.03em): section titles on desktop. On mobile the same heading becomes a 0.875rem/600 sticky blurred strip under the top bar.
- **Headline Contact** (650, clamp 1.75-2.5rem, 1.1, -0.035em): the contact section's lead, which replaces the section title there.
- **Subhead** (500, clamp 1.125-1.375rem, -0.015em): the role line under the name.
- **Title** (600, 1.125rem, -0.015em): project titles, archive and form sub-headings; service titles go to 1.25rem/-0.02em.
- **Body Lead** (400, 1.0625rem): intro pitch and contact sub-copy, capped at 26-32rem.
- **Body** (400, 1rem, 1.65, ss01): everything else; descriptions capped near 36rem. `text-wrap: pretty` on paragraphs, `balance` on headings.
- **Label** (500, 0.875rem): nav links, form labels, choice chips, project links.
- **Mono Meta** (400, 0.8125rem, tabular): project kind and year, archive years, step counters.
- **Mono Tag** (400, 0.75rem): stack tags.

### Named Rules
**The Tracking Ladder Rule.** Letter-spacing tightens with size: 0 at label/mono, -0.015em at title, -0.03em at headline, -0.04em at display. Never positive tracking, never uppercase labels.

**The Mono Is Metadata Rule.** Geist Mono sets only years, kinds, tags and counters. Headings, buttons and labels stay in Geist.

## Layout

A centered shell (max 1280px) with a fluid gutter (`spacing.gutter`). From 1024px the shell is a flex row with a 4rem gap: the intro column (46%) is sticky at the top, full viewport height, its content spaced between the identity block and the foot (socials, divider, theme toggle); the main column (52%) scrolls with 6rem vertical padding. Below 1024px it is one column: a 4rem sticky top bar with name and theme toggle, blurred `bg` at 85% and a hairline that appears once scrolled, then intro, then content.

Sections are separated by `spacing.section`. Inside sections the rhythm is rem-based: 0.4rem in tight clusters (tags, icon gaps), 0.75rem between buttons, 1-1.25rem between stacked items and form fields, 2-3rem between sub-blocks. Two-column sub-grids (services, steps, form rows, about with portrait) switch on at 640px. The archive drops its stack column below 640px.

## Elevation & Depth

Flat. No box-shadows anywhere at rest or on hover; depth comes from tonal steps (ground, surface, surface-2) and 1px hairlines. The two translucent layers are functional, not decorative: the sticky top bar and mobile section titles blur the content behind them (bg at 85%, 12px blur). The cursor-following radial spotlight (600px circle of `spot`) is the one atmospheric layer, desktop pointer only.

### Shadow Vocabulary
- **Focus halo** (`box-shadow: 0 0 0 3px accent-soft`): input focus only, paired with an accent border.
- **Tilt lift** (`0 24px 48px -24px oklch(0 0 0 / 0.55)`): only on a project screenshot while it is being tilted under the cursor. The one sanctioned exception to Flat-By-Default, because the 3D tilt needs a ground to rise from.
- **Lightbox scrim** (`oklch(0.1 0.01 260 / 0.78)` + 6px blur): the `::backdrop` of the project lightbox.

### Named Rules
**The Flat-By-Default Rule.** Surfaces never lift. Hover answers with a surface fill or a color change, not a shadow or translate-up. Sole exception: the tilting project screenshot (see Tilt lift).

## Shapes

Gently rounded rectangles (8px) for everything that is a container or control: buttons, inputs, image frames, project hover cards, the services grid, the portrait, the status panel. Small 4px corners for tags and the focus outline. Full pills (999px) only for selectable choice chips and the circular step counters. Borders are always 1px in `line`; frames around imagery use the same hairline over a surface-2 fill. The services block is a hairline grid: 1px gaps over a `line` background, so cells are separated by drawn rules rather than spacing.

## Components

### Buttons
Confident and compact, never loud.
- **Shape:** 8px radius, 2.875rem tall, 1.15rem horizontal padding, 600 weight at 0.9375rem, optional 18px leading icon.
- **Primary:** accent fill with accent-ink text. Used for WhatsApp, the main conversion.
- **Hover / Focus:** primary mixes 12% of text into the accent; all buttons press down 1px on active; focus is the global 2px accent outline at 3px offset. Transitions 200ms ease-out-quart.
- **Ghost:** transparent with a hairline border and text color; hover raises the border to text-3 and fills with surface.
- **Icon button:** 2.5rem square, transparent, text-2; hover fills surface and brightens to text. Used for socials and the theme toggle.
- **Floating WhatsApp (mobile):** the primary button fixed bottom-right with a 4px ground-colored outline ring; enters with a 350ms rise and hides at the contact section and on desktop.

### Chips
- **Tags:** mono 0.75rem on surface-2, 4px radius, no border. Static, non-interactive.
- **Choice chips:** pill, hairline border, label type in text-2; hover brightens border and text; selected takes the accent border and accent-soft fill.

### Cards / Containers
- **Project item:** screenshot frame (16:10, 8px radius, hairline, surface-2 fill, image anchored top) over title row, description, tags and an optional code link. On desktop the whole item is the link target, pads 1.25rem, fills surface on hover while siblings dim to 50%, the title turns accent and its arrow nudges up-right, the image scales to 1.025 over 700ms.
- **Service cells:** ground-filled cells inside the hairline grid, 1.75rem by 1.5rem padding, checklist with muted check icons.
- **Archive table:** hairline-ruled rows, mono year column, name with a small description underneath, row hover fills surface.
- **Steps:** numbered with a 2rem circular hairline counter in mono.

### Inputs / Fields
- **Style:** surface fill, hairline border, 8px radius, 2.875rem minimum height, text-3 placeholder, accent caret. Labels above in label type, optional hints in text-3.
- **Focus:** accent border plus the 3px accent-soft halo; no outline.
- **Error / Disabled:** invalid state turns the border red with red helper text below; disabled buttons drop to 60% opacity with a progress cursor and an inline spinner.

### Navigation
- **Scrollspy (desktop):** vertical list of label-type links in text-3, each preceded by a 1px rule 2rem long. Hover and current brighten to text and extend the rule to 4rem; the current item's rule turns accent. Hidden below 1024px.
- **Mobile:** the sticky top bar with name and theme toggle; section titles stick beneath it as blurred strips.

### Spotlight
A fixed, pointer-events-none radial gradient that follows the cursor across the page at 7-8% accent tint, fading in over 600ms. The system's quiet atmosphere; keep it this faint.

### Particle monogram (signature)
A fixed full-viewport canvas (`.particles`, Canvas 2D) whose particles assemble into a Geist 700 glyph inside the `.stage` box: `GO` at the top of the page, then `</>` Projetos, `{ }` Serviços, `Oi!` Sobre, `@` Contato, following the scrollspy. Particles flee the pointer (radius 110px desktop / 70px touch) and spring back (k 0.045, damping 0.8); morphs sweep left-to-right with a staggered start. About 16% of particles are `accent`, the rest `text-3`; 26–60 faint ambient motes drift across the viewport. Desktop: the stage fills the left column between nav and socials. Mobile: it sits beside the social icons and adds no height. Budgets: 1300 particles desktop, 520 touch/small, DPR capped at 2 / 1.5; the loop stops when the tab is hidden; under reduced motion a static glyph is drawn per section. This is the page's single "wow" moment: do not add competing animated backgrounds.

### Project screenshot (3D + lightbox)
The screenshot is a button. On fine pointers it tilts toward the cursor (max ±5° Y, ±4° X, 1000px perspective) with a soft white glare following the pointer and an "Ampliar" pill. Click/tap opens a native `<dialog>` lightbox; the image morphs from card to lightbox with a View Transition (`view-transition-name: shot-<index>`, 550ms ease-out-quart), falling back to an instant open where unsupported or under reduced motion. Escape, the close button or a backdrop click close it, and focus returns to the trigger.

## Do's and Don'ts

### Do:
- **Do** keep the accent to actions, the current state, focus and hover feedback; everything else is neutral.
- **Do** set running copy in text-2 and reserve text for headings, names, labels and emphasis.
- **Do** frame every project image at 16:10 with an 8px radius and a 1px line border over surface-2.
- **Do** use 1px `line` hairlines for all structure; build grids of cells with 1px gaps over a line background.
- **Do** animate only transform, opacity and clip-path with ease-out-quart (cubic-bezier(0.25, 1, 0.5, 1)), 500-900ms for reveals and 200ms for state changes, and let `MotionConfig reducedMotion="user"` turn it off.
- **Do** tune light mode values separately (copper accent, darker text-3) rather than inverting dark.

### Don't:
- **Don't** add box-shadows to cards, buttons or images; the input focus halo is the only shadow.
- **Don't** use neon glow, gradient blobs or glass cards; backdrop blur is only for the sticky bars.
- **Don't** set headings, buttons or labels in Geist Mono, and don't use uppercase tracked labels.
- **Don't** introduce a second accent hue; red exists only for form errors.
- **Don't** give controls or containers radii other than 4px, 8px and full pill.
