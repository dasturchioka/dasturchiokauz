---
name: dasturchioka
description: A text-first personal page where every project, company, place and year named in the story is a tinted badge carrying its own mark.
colors:
  ink: "#16161a"
  soft: "#5d5d66"
  paper: "#f6f6f4"
  line: "#e4e4e0"
  line-strong: "#b9b9b3"
  chip: "#ffffff"
  telegram: "#1670a6"
  telegram-deep: "#125d8a"
  live: "#1f9d55"
typography:
  closing:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.68
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.25
  section:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    letterSpacing: "-0.005em"
  secondary:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
  date:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "12.5px"
    fontWeight: 400
    fontFeature: "tnum"
rounded:
  badge-logo: "3px"
  chip: "6px"
  button: "8px"
  preview: "10px"
  full: "999px"
spacing:
  column: "660px"
  gutter: "20px"
  paragraph: "20px"
  section: "64px"
  section-major: "80px"
components:
  badge:
    rounded: "{rounded.chip}"
    padding: "1px 7px 1px 6px"
    fontSize: "0.9em"
    fontWeight: 500
  stack-tile:
    backgroundColor: "#ecece8"
    rounded: "{rounded.chip}"
    padding: "4px 10px"
    height: "32px"
  button-contact:
    backgroundColor: "{colors.telegram}"
    textColor: "#ffffff"
    rounded: "{rounded.button}"
    padding: "8px 14px"
  button-contact-hover:
    backgroundColor: "{colors.telegram-deep}"
    textColor: "#ffffff"
  work-thumb:
    rounded: "{rounded.chip}"
    width: "112px"
  work-preview:
    backgroundColor: "{colors.chip}"
    rounded: "{rounded.preview}"
    width: "320px"
    height: "200px"
---

# Design System: dasturchioka

## Overview

**Creative North Star: "The Letter With Evidence"**

A single narrow column of first-person prose on quiet, near-neutral paper. The page reads like a letter, and every proper noun that can be proven is: each project, company, place and year named in the story is a small tinted badge carrying its own mark (the real logo where one exists), hovering plays that mark's small motion, and pointing at a project floats its real screenshot into the empty right gutter. Everything else stays out of the way: one sans family, one ink, one secondary grey, hairlines instead of boxes.

Density is low and the rhythm is literary: 17px body at a generous 1.68 line height, short labelled sections below the story (What I can build for you, Work, Experience, Stack, Quick answers), and one larger closing line. The system refuses the dark developer hero with a typing animation and the agency services grid.

**Key Characteristics:**
- Light, near-neutral paper ground; never cream, never dark.
- Colour comes from the badges' pale tones and the real logos they carry, plus one reserved contact blue and one availability green.
- Geist for everything; Geist Mono only for date ranges.
- Flat surfaces with 1px hairlines; the floating preview is the only lifted object.
- One staggered settle on load; all motion respects reduced motion.

## Colors

A near-achromatic ink-on-paper palette in which saturated colour is borrowed, never owned.

### Primary
- **Telegram Contact Blue** (telegram): the one contact action, as the filled "Message on Telegram" button and the closing "Tell me on Telegram." link. Hover deepens to **Deep Contact Blue** (telegram-deep).

### Secondary
- **Availability Green** (live): only the 7px availability dot beside "Available for projects".

### Neutral
- **Ink** (ink): names, headings, links, emphasised words in the story. Story body text sits at 90% ink.
- **Soft Graphite** (soft): roles, project lines, metadata, footer, quiet links at rest.
- **Neutral Paper** (paper): the page ground.
- **Hairline** (line): row dividers, chip borders, thumbnail borders, the footer rule.
- **Strong Hairline** (line-strong): the hairline on hover or focus, for chips and work thumbnails.
- **Chip White** (chip): chip fill and the preview frame, one step brighter than paper.

### Badge tones (content, not tokens)
Ten pale tones in `assets/css/main.css`, each a set of three: background, text and a deeper hover background (amber, green, teal, sky, indigo, orange, stone, ink, navy, violet). Each project and company picks the tone nearest its brand in `lib/profile.ts` (PANDA amber, Yangi Hayot green, LUMMI stone, Tamal navy, IELTS indigo, Gray Area ink, Reveo green, Coddy orange). Tone text colours meet AA contrast on their own backgrounds.

### Marks (content)
Real logos live in `public/icons/org/` (projects and employers, 64px) and `public/icons/stack/` (Simple Icons brand marks, plus the official favicons for Payme, Click, Uzum Bank and Codex). Where no real mark could be fetched (Lumex, Data Ta'lim, Uzcosmos, the IELTS platform) a plain symbol tile stands in, never an imitation logo; grammY is a letter tile. The masthead's Chorsu Bazaar dome (`public/images/chorsu.svg`, drawn in the Paper file "dasturchioka.uz") is the page's only illustration.

### Named Rules
**The Borrowed Colour Rule.** The page owns no accent. Saturated colour appears only inside real logos, the reserved contact blue, or the availability dot; badge tones stay pale.

**The One Door Rule.** Telegram blue marks the contact action and nothing else. Secondary links (LinkedIn, GitHub, project URLs) stay ink or soft graphite with an underline.

## Typography

**Body Font:** Geist (self-hosted variable, 400–600, with ui-sans-serif, system-ui)
**Mono Font:** Geist Mono (400, with ui-monospace), date ranges only

**Character:** A neutral reading face that lets the prose, the badges and the screenshots carry the identity. Hierarchy comes from weight (400 / 500 / 600) and ink versus graphite, not from size jumps.

### Hierarchy
- **Closing** (600, 26px mobile / 30px from 640px, 1.25, -0.02em, balanced): the single closing question in the footer. The only large type on the page.
- **Body** (400, 17px, 1.68): the story column. Emphasis is 600 ink for the person's names, 500 ink for employers and schools.
- **Title** (600, 16px): project names in Work rows, preceded by their 18px logo. The masthead name is 600, 17px, -0.01em.
- **Section** (600, 15px, -0.005em): section headings (What I can build for you, Work, Experience, Stack, Quick answers), sentence case, no decoration.
- **Secondary** (400, 15px, 1.55–1.6): project descriptions, FAQ answers, experience rows; 500 for FAQ questions and roles.
- **Label** (400, 13px): project kind and link, footer metadata. Stack group names use 14px weight 500 graphite; the masthead place is 14px ink over 12.5px coordinates and time.
- **Service** (500, 16px): the client problem that heads each service, over a 15px graphite line.
- **Date** (Geist Mono 400, 12–12.5px, tabular figures): date ranges in Experience and the year in Work rows.

### Named Rules
**The One Family Rule.** Geist sets everything. Geist Mono appears only on date ranges; never on labels, headings or body text.

**The Weight, Not Size Rule.** Within the column, rank is expressed by 600/500/400 and ink/graphite. Only the closing line is set large.

## Layout

One centred column, 660px max including 20px side padding, so measure stays near 620px. Top padding is 48px on mobile and 80px from 640px. Story paragraphs are separated by 20px; the story leads into Work after 80px, and later sections follow every 64px, with 80px before the closing footer and 40px inside it above its content.

Work rows are a two-column grid: a 96px (mobile) or 112px (desktop) thumbnail at 1.6:1 beside the text block, 16px gap, 16px vertical padding, hairline dividers top and bottom. Experience switches from stacked to two columns at 640px. Stack is two groups (Technologies, AI), each a wrapping row of tiles with 8px gaps and 20px between groups.

The masthead is a row: 52px round portrait, then name, role and (from 640px) the availability link; at right, "Tashkent, Uzbekistan" over Chorsu Bazaar's coordinates and the live Tashkent time, beside the 58 × 42px dome. On mobile only the dome stays at right and the availability link drops below the masthead as its own line.

The right gutter is deliberately empty on desktop: it is where the floating preview appears. When the gutter is narrower than the preview, the preview sits above or below the pointer's line instead; below 768px it is not shown and the Work thumbnails carry the images.

## Elevation & Depth

Flat by default. Depth comes from paper versus chip-white and from 1px hairlines; there are no resting shadows. The single lifted object is the floating screenshot preview.

### Shadow Vocabulary
- **Preview lift** (`box-shadow: 0 18px 40px -12px rgb(22 22 26 / 0.28)`): only the floating screenshot preview.

### Named Rules
**The One Lifted Thing Rule.** Only the floating preview casts a shadow. Chips, rows, thumbnails and buttons stay flat.

## Shapes

Small, quiet radii stepped by object size: 3px on badge logos, 4px on Work-row logos, 6px on badges, stack tiles and work thumbnails, 8px on the contact button, 10px on the floating preview, full circles for the portrait and the availability dot. Borders are always 1px hairlines. Badges are the exception: they have no border at rest and gain a 1px inset ring at 25% of their text colour on hover.

## Components

### Badge (signature)
Inline evidence inside a sentence: a name in a pale tinted pill with its own 14px mark at left. One component (`Chip.vue`) serves every kind; `ProjectChip` and `OrgChip` fill it from `lib/profile.ts`.
- **Shape:** 6px radius, 1px 7px 1px 6px padding, 0.9em weight 500, never wraps, baseline-aligned with the sentence.
- **Kinds and marks:** projects and companies carry their logo (3px radius); a place, a year or teaching carries a stroked glyph (pin, house, calendar, graduation cap).
- **Hover:** background deepens to the tone's hover shade and a 1px inset ring appears (150ms ease-out), then the mark plays its motion once (ease-out-quint `cubic-bezier(0.23, 1, 0.32, 1)`): logos hop 3px (460ms), the calendar swings from its top (560ms), the cap tosses (560ms), the pin drops and squashes (520ms), the house hops. Project badges also sweep a band of light across themselves (700ms, 80ms delay), show the floating screenshot, and jump to their Work row on click. Companies with a known site link out.
- **Reduced motion / touch:** colour change only; no mark motion or sweep.

### Stack Tile
- 32px-tall tile, `#ecece8` fill, inset 1px ring at 5% black, 6px radius, 16px brand mark and 14px name. Static: no hover motion.

### Service Row
- A client problem in 16px weight 500 ink, then one graphite line on what gets built, closing with "See" and the project badges that prove it.

### Contact Button
The one filled control on the page.
- **Shape:** 8px radius, 8px × 14px padding, 15px weight 500, inline Telegram mark at 16px.
- **Colour:** contact blue fill, white text.
- **Hover / Active:** fill deepens to deep contact blue (200ms ease-out); press nudges down 1px.

### Text Links
- **Style:** underline in a pale grey (#c4c4be), 1px, 3px offset; colour inherits (ink or soft graphite).
- **Hover:** underline takes the text colour (160ms ease-out). Quiet links shift from soft graphite to ink.
- **Closing link:** contact blue, 1.5px underline at 5px offset, thickening to 2.5px on hover.

### Work Row
- Thumbnail (6px radius, hairline border) beside logo + name, year in mono, one-line description in graphite, then kind and live link in 13px.
- **Hover:** thumbnail hairline strengthens and brightness lifts slightly; the row also drives the floating preview.

### Floating Preview (signature)
- 320 × 200px screenshot in a white frame, 10px radius, hairline border, the preview lift shadow.
- Appears in the right gutter beside the column, vertically following the pointer with eased lag (0.18 per frame); keyboard focus anchors it beside the focused element. Enters from 95% scale, 2px blur and zero opacity over 300ms ease-out-expo. Hidden on scroll and on touch or coarse pointers. Under reduced motion it jumps to position without lag.

### Availability Indicator
- 7px green dot before "Available for projects", which is itself the Telegram link. A ring pulses outward twice after the entrance settles, then stops for good.

### Focus
- All focusable elements: 2px ink outline, 3px offset, 4px radius.

### Motion
- **Settle:** the column enters once, top to bottom: 8px rise, 3px blur clearing, 700ms ease-out-expo, 70ms stagger per block. Skipped under reduced motion, as are the dot pulse, the badge motions, the preview lag and smooth scrolling.
- **Badge motions:** one short, single-play motion per mark on hover (see Badge). They never loop.

## Do's and Don'ts

### Do:
- **Do** introduce every project, company, place and year in prose as a Badge with its own mark; projects link to their Work row.
- **Do** use the real logo for a mark; when it can't be had, use a plain symbol tile, never an imitation.
- **Do** keep colour borrowed: saturation enters only through real logos; badge tones stay pale.
- **Do** reserve contact blue for the Telegram action.
- **Do** separate content with 1px hairlines and whitespace; strengthen the hairline for hover.
- **Do** set dates in Geist Mono with tabular figures, and nothing else in mono.
- **Do** give every motion a reduced-motion fallback that removes it.

### Don't:
- **Don't** use a dark developer hero with a typing animation, or an agency-style services grid of icons and cards; services are plain rows tied to real projects.
- **Don't** shift the paper toward cream or darken it.
- **Don't** use contact blue or availability green decoratively.
- **Don't** add resting shadows to badges, tiles, rows, thumbnails or buttons; only the floating preview lifts.
- **Don't** add a second loop to the page: the availability pulse runs twice and stops.
