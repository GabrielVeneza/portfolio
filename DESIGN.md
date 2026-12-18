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
    fontSize: "clamp(2.75rem, 1.6rem + 5vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.045em"
  section:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 2.2vw, 2.75rem)"
    fontWeight: 650
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  title:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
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
    lineHeight: 1.5
  mono-meta:
    fontFamily: "'Geist Mono Variable', ui-monospace, 'SFMono-Regular', monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    letterSpacing: "0"
    fontFeature: "'tnum'"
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
  block: "clamp(3rem, 2.25rem + 3vw, 5rem)"
  section: "clamp(5.5rem, 4rem + 7vw, 10rem)"
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  wrap: "72rem"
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

Density is calm and editorial, and the page speaks to a small-business owner first. It is one centered column (max 72rem) under a solid sticky header: name, section links and theme toggle (a menu sheet on mobile). The order follows a buyer's questions: who and what (hero with the particle monogram), proof (one case study, then two projects side by side, technical repos collapsed), what he sells and how working together goes (services, four steps), who he is (large portrait), and how to start (contact with WhatsApp first). Light mode is an equal citizen with its own tuned values, not an inversion.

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
A closed scale of six steps plus display, exposed as `--fs-*` tokens; nothing else is allowed.
- **Display** (`--fs-display`, 700, 0.95, -0.045em): the name as h1. Once per page.
- **Section** (`--fs-2xl`, 650, 1.05, -0.035em): section H2s, the case-study title and the contact lead, at every breakpoint.
- **Title** (`--fs-xl` 24px, 650, -0.03em): project titles, service titles, "Como funciona", and the hero role line (500).
- **Lead** (`--fs-lg` 18px, 400, 1.6): hero pitch, section subs, case description, About lead (in `text`), contact sub-copy; step titles at 650.
- **Body** (`--fs-base` 16px, 400, 1.65, ss01): everything else.
- **Label** (`--fs-sm` 14px, 500): nav, buttons, form labels, chips, meta, stack line, notes.
- **Mono meta** (`--fs-xs` 13px): years and step numbers only.

One heading weight (650); 700 only for the display name.

### Named Rules
**The Tracking Ladder Rule.** Letter-spacing tightens with size: 0 at label/mono, -0.015em at title, -0.03em at headline, -0.04em at display. Never positive tracking, never uppercase labels.

**The Mono Is Metadata Rule.** Geist Mono sets only years and step numbers. Project kinds and stacks are plain label text, never chips. Headings, buttons and labels stay in Geist.

## Layout

One column. `.wrap` centers content at 72rem with a fluid gutter. The header is sticky and opaque (no translucent bars), 4rem tall, with a hairline once scrolled; below 768px the section links move into a menu sheet opened by a 44px button.

Rhythm is two-tier: `spacing.section` (88-160px) between sections, `spacing.block` (48-80px) between blocks inside a section, and 0.6-1.5rem inside a group. Every section opens with an in-flow H2 at the section size, an optional one-line lead in `lead` type, then `spacing.block` before content. More space above a heading than below it.

Section order and composition:
- **Hero:** two columns from 900px (text 1.35fr, particle stage 1fr); one column on mobile with full-width buttons and no stage.
- **Projetos:** the first featured project is a case study (full-width 16:10 shot, then a two-column body: title, meta, outcome sentence and links on the left; highlight checklist, honesty note and stack line on the right). The next featured projects sit two-up from 768px. Older technical repos live in a closed `<details>` ("Mais projetos técnicos").
- **Serviços:** two cells in the hairline grid, then "Como funciona" as four columns (two at 640px), each step a hairline top rule, an accent mono number, a title and a short line.
- **Sobre:** portrait (4:5, up to 26rem) beside the heading and prose from 768px.
- **Contato:** two columns from 900px: avatar, lead, sub-copy and the WhatsApp primary button; the form in a hairline box whose submit is a ghost button labelled with where it sends.
- **Footer:** name and role, WhatsApp link, socials, year.

Line length: running copy capped at 34-36rem.

## Elevation & Depth

Flat. No box-shadows anywhere at rest or on hover; depth comes from tonal steps (ground, surface, surface-2) and 1px hairlines. The header is opaque; no bar is translucent, so content never ghosts behind chrome. The cursor-following radial spotlight (600px circle of `spot`) is the one atmospheric layer, desktop pointer only.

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
- **Large:** `btn-lg` (3.25rem, 1rem text) for the hero and contact actions; full width below 640px.
- **One primary per view:** the WhatsApp button is the only accent fill in any viewport; the form submit and secondary actions are ghost.

### Chips
- **Choice chips:** pill, hairline border, label type in text-2; hover brightens border and text; selected takes the accent border and accent-soft fill.

### Cards / Containers
- **Project card:** screenshot frame (16:10, 8px radius, hairline, surface-2 fill, image anchored top) over title, a one-line tagline in text-2, the live host in mono with a green "no ar" dot (links to the site), and 2–3 pill tags. The whole screenshot opens the lightbox, which holds the full description, highlights, stack, demo note and the "Abrir site" / "Código" buttons. From 768px the first project spans both columns (image left, text right); below 768px the cards become a horizontal scroll-snap carousel (86% width, next card peeking) with accent pill dots.
- **Tags:** pill, hairline border, surface fill, label type in text-2. Used for project highlights, service deliverables and the About stack. Prefer tags over sentences.
- **Service card:** surface fill, hairline, 8px radius; accent-soft icon tile, title, audience line in text-3, tags, and a closing mono code line above a dashed hairline.
- **Archive:** a closed `<details>` with a count; rows of mono year, name and short description, each row a link to the repo; name turns accent on hover.

### Section bands
Serviços and Contato sit on full-bleed `surface` bands (box-shadow + clip-path bleed, `space-block` padding); Projetos and Sobre stay on `bg`. Inside a band, cards, tags, the script card and inputs drop to `bg` so they read as raised.

### Mobile (<768px / <900px)
- Services become a two-tab segmented control (Sites / Sistemas) showing one card at a time; the icon tile is hidden.
- The contact form collapses behind a dashed "Prefere escrever? Use o formulário" toggle (<900px); WhatsApp stays the only primary action. The form title is hidden there because the toggle already says it.
- Project card tags drop to `fs-xs` with tighter padding so they wrap two per line.

### Inputs / Fields
- **Style:** surface fill, hairline border, 8px radius, 2.875rem minimum height, text-3 placeholder, accent caret. Labels above in label type, optional hints in text-3.
- **Focus:** accent border plus the 3px accent-soft halo; no outline.
- **Error / Disabled:** invalid state turns the border red with red helper text below; disabled buttons drop to 60% opacity with a progress cursor and an inline spinner.

### Navigation
- **Header (all sizes):** solid `bg`, name left, section links right in label type (text-3; hover and current go to text, current gets a 1px accent underline that scales in from the left), theme toggle. No section is current while the hero is on screen.
- **Mobile (<768px):** the links collapse into a sheet under the header (18px links on hairline rows, Escape or a link closes it), opened by a 44px menu button.
- **Floating WhatsApp (<900px):** a 56px round accent button, icon only with a screen-reader label, shown after the hero and hidden in Contato. The footer reserves 6rem so it never covers content.

### Spotlight
A fixed, pointer-events-none radial gradient that follows the cursor across the page at 7-8% accent tint, fading in over 600ms. The system's quiet atmosphere; keep it this faint.

### Hero photo
Owner's portrait (`/hero.webp`): 4:5 on the right from 900px, 16:10 above the name on mobile; 8px radius, hairline. Opens with a clip-path inset reveal. The particle canvas keeps only its ambient motes (no `.stage`, so no monogram).

### Code card (signature)
"Código vira produto": a `bg` card with hairline, 8px radius and the page's one soft offset shadow. A mono line with an accent `›` prompt is typed (34ms per character, accent block caret), then a dashed hairline and the result it produces: accent-soft icon tile, title in text, detail in text-2, optional accent mini bars. It cycles agenda → pedido → painel (3.2s hold), pauses when the tab is hidden, and shows the first example statically under reduced motion. It overlaps the photo's left edge on desktop and sits under the photo (overlapping its bottom edge) on mobile.
The same grammar carries the rest of the page: the `›` mono prompt, dashed hairline dividers and check-in-accent outputs. "Como funciona" is a script card of four `fn()` lines with their results, revealed in sequence on view; services end in a mono code line; project cards show their live host in mono. Use it only where the code line says something true about the deliverable; never as decoration or as a label above a heading.

### Project screenshot (3D + lightbox)
The screenshot is a button. On fine pointers it tilts toward the cursor (max ±5° Y, ±4° X, 1000px perspective) with a soft white glare following the pointer and a "Ver detalhes" pill. Click/tap opens a native `<dialog>` lightbox; the image morphs from card to lightbox with a View Transition (`view-transition-name: shot-<index>`, 550ms ease-out-quart), falling back to an instant open where unsupported or under reduced motion. Escape, the close button or a backdrop click close it, and focus returns to the trigger.

## Do's and Don'ts

### Do:
- **Do** keep the accent to actions, the current state, focus and hover feedback; everything else is neutral.
- **Do** set running copy in text-2 and reserve text for headings, names, labels and emphasis.
- **Do** frame every project image at 16:10 with an 8px radius and a 1px line border over surface-2.
- **Do** use 1px `line` hairlines for all structure; build grids of cells with 1px gaps over a line background.
- **Do** animate only transform, opacity and clip-path with ease-out-quart (cubic-bezier(0.25, 1, 0.5, 1)), 500-900ms for reveals and 200ms for state changes, and let `MotionConfig reducedMotion="user"` turn it off.
- **Do** tune light mode values separately (copper accent, darker text-3) rather than inverting dark.

### Don't:
- **Don't** add box-shadows to cards, buttons or images; the only shadows are the input focus halo and the hero code card.
- **Don't** use neon glow, gradient blobs, glass cards or translucent sticky bars; backdrop blur is only for the lightbox scrim.
- **Don't** set headings, buttons or labels in Geist Mono, and don't use uppercase tracked labels.
- **Don't** introduce a second accent hue; red exists only for form errors.
- **Don't** give controls or containers radii other than 4px, 8px and full pill.
