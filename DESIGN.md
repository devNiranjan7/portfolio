---
version: alpha
name: Dev Niranjan Portfolio
description: A warm charcoal and bone developer portfolio with one gold accent, light grotesque headlines, ruled grids, layered panels and an arched portrait. Draws on Retool (colour, grids), Linear (navbar, panels) and Oura (gold, spacing).
colors:
  canvas: "#151515"
  inset: "#0e0e0e"
  card: "#1b1b1a"
  raised: "#242424"
  field: "#232322"
  bone: "#e9ebdf"
  muted: "#b6b8af"
  faint: "#85877f"
  line: "#2e2f2d"
  strong: "#433e38"
  outline: "#8b867f"
  gold: "#ddaa61"
  send-blue: "#518dd2"
  chip: "#ced0c6"
typography:
  display: { fontFamily: Geist, fontWeight: 300, lineHeight: 1.02, letterSpacing: -0.035em }
  hero: { fontSize: "48px / 60px / 72px (mobile / tablet / desktop)" }
  section-title: { fontSize: "48px / 72px" }
  body: { fontFamily: Geist, fontSize: 16-18px, fontWeight: 300 }
  label: { fontFamily: Space Grotesk, fontSize: 12px, letterSpacing: 0.08em, textTransform: uppercase }
  button: { fontFamily: Space Grotesk, fontSize: 14-15px }
rounded:
  chip: 6px
  field: 6px
  tile: 12px
  card: 16px
  prompt: 20px
  project: 24px
  pill: 999px
layout:
  max-width: 1240px
  gutter: 20px
  section-padding: "112px mobile, 144px desktop"
---

## Overview
Dark, warm and calm. Bone replaces white, charcoal replaces black, and structure comes from 1px rules instead of shadows. Gold marks what deserves attention.

## Page structure
**Home:** navbar, hero (with prompt box), about, skills, projects (three featured), contact, footer.
**/projects:** navbar, back link, grid of all projects, footer.

## Colours
- `canvas` is the page; `inset` is the alternate band (About).
- `card` and `raised` are the two surface steps. `line` divides; `strong` rules the footer.
- `bone` is primary text and the filled button. `muted` and `faint` are secondary text.
- `gold` is the only accent: progress line, hover borders, focus ring, one headline word.
- `send-blue` appears only on the round button in the prompt box.
- Project washes: clay `#3a2418`, forest `#1d2b20`, ochre `#3b2a0e`, navy `#1c2736`, teal `#143033`, plum `#33202a`.

## Components
- **Navbar:** fixed, 64px, blurred canvas, centred links, outline Resume and bone "Let's talk" pills, gold scroll progress line. Menu button below 768px.
- **Pills:** 44px (60px large). `pill-bone` is primary, `pill-line` is secondary. Lift 2px on hover.
- **Panel:** `card` fill, 1px `line` border, faint top highlight.
- **Ruled grid:** square cells sharing 1px borders, with a gold glow that follows the pointer.
- **Prompt box:** bone box with a second outline 5px outside; typed question, answer and suggestion chips.
- **Portrait:** the original photo, not filtered or flipped, in an arched frame with a thin gold outline 10px outside and a soft halo behind.
- **All-projects card:** illustration on a coloured wash, then name, description, stack chips and two pills. The illustration lifts on hover.
- **Skills:** from 1024px, group list on the left, description and tiles on the right. Below that, an accordion whose closed rows preview their tools with a fade.
- **Project card:** text on the left, illustrated app window on a coloured wash on the right.
- **Contact form:** panel with labelled fields and a full-width bone button.
- **Footer:** link columns above a full-width name.

## Motion
| What | Behaviour |
|---|---|
| Entrances | 0.45-0.55s rise and fade, `cubic-bezier(.2,.7,.2,1)` |
| About headline | Words brighten with scroll |
| About timeline | A gold line grows down through the facts, each appearing at its dot |
| Project cards | Stack while scrolling (screens at least 1024px wide and over 700px tall) |
| Prompt | Question types itself |

All motion respects `prefers-reduced-motion`.

## Do
- Use `bone` where you would use white.
- Keep headlines at weight 300.
- Keep one accent colour.

## Don't
- Don't add serif fonts, extra accent colours or heavy shadows.
- Don't present illustrations as screenshots or invented numbers as results.
