---
name: After School
description: A lesson catalogue styled as a school register.
colors:
  ground: "#eef0fa"
  paper: "#fff"
  ink: "#1f2446"
  ink-muted: "#535b77"
  line: "#dce0ee"
  placeholder: "#dfe3f3"
  register: "#282b59"
  register-ink: "#f9f9ff"
  register-muted: "#d2d7f6"
  register-line: "#595d89"
  availability-ink: "#2d5d42"
  availability-mark: "#477c58"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "4rem"
    fontWeight: 760
    lineHeight: 0.99
    letterSpacing: "-0.04em"
  wordmark:
    fontSize: "1.15rem"
    fontWeight: 780
    letterSpacing: "-0.025em"
  total:
    fontSize: "1.75rem"
    fontWeight: 750
    lineHeight: 1.15
  title:
    fontSize: "1.45rem"
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  price:
    fontSize: "1.24rem"
    fontWeight: 750
  body:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.45
  label:
    fontSize: "0.875rem"
  availability:
    fontSize: "0.875rem"
    fontWeight: 650
rounded:
  mark: "2px"
  button: "8px"
  tile: "14px"
spacing:
  compact: "4px"
  pair: "16px"
  grid: "22px"
  inset: "24px"
components:
  register-masthead:
    backgroundColor: "{colors.register}"
    textColor: "{colors.register-ink}"
    typography: "{typography.wordmark}"
  register-totals:
    backgroundColor: "{colors.register}"
    textColor: "{colors.register-ink}"
    typography: "{typography.total}"
  lesson-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
  lesson-availability:
    textColor: "{colors.availability-ink}"
    typography: "{typography.availability}"
  button-retry:
    backgroundColor: "{colors.register}"
    textColor: "{colors.register-ink}"
    rounded: "{rounded.button}"
    padding: "8px 16px"
  button-retry-hover:
    backgroundColor: "{colors.ink}"
---

# Design System: After School

## Overview

**Creative North Star: "The School Register"**

The catalogue pairs the order of a school register with subject photography. An indigo masthead establishes the hierarchy, and a lavender canvas separates the white lesson cards.

Each card gives the subject, location, price and availability a consistent place. The photograph helps identify the subject at a glance and the details follow in the same order across the catalogue.

**Key Characteristics:**

- Indigo masthead over a lavender catalogue.
- Cropped subject photographs above consistent text rows.
- Written availability with small rectangular seat marks.

## Colors

### Primary

- **Register Indigo** anchors the masthead, catalogue totals and retry button. Near-white Register Ink carries essential text, Pale Indigo carries supporting text and labels, and Register Rule separates blocks within the band.

### Secondary

- **Availability Green** colors the written count. Open-seat marks use the lighter green and unfilled marks use the field rule.

### Neutral

- **Lavender Ground** sets off White Paper cards. Deep Ink carries primary details, Muted Ink carries locations, and the Field Rule defines card edges and the availability divider. Placeholder Lavender covers loading tiles and unavailable photographs.

**The Written Availability Rule.** Pair seat marks with a written count so availability can be read without color.

## Typography

Bricolage Grotesque is used from the wordmark through the lesson details, with system UI and sans-serif fallbacks. The tight display heading leads into the smaller totals, card titles, prices, body copy and labels. The display drops to 2.85rem on the single-column layout.

**The Tabular Numerals Rule.** Set catalogue totals and prices with tabular numerals.

## Layout

The container is capped at 74rem and uses 24px side gutters, tightening to 16px at 42rem. The catalogue uses three equal columns above 63rem, two at and below 63rem, and one at and below 42rem. The 22px grid gap tightens to 15px on the single-column layout. On that layout the totals stack beneath the introductory copy.

## Elevation & Depth

Flat surfaces are distinguished by the indigo band, lavender ground and white cards. Thin rules outline cards and separate their availability rows.

## Shapes

Rounded cards clip their photographs to the upper corners using the same radius as the loading tiles. The retry button and rectangular seat marks use progressively tighter corners.

## Components

- **Masthead and totals** use a shared indigo field. Each total puts a tabular number above its muted label and aligns both to a vertical rule.
- **Lesson card** opens with a 19:11 photo crop. The subject and location share a row with the right-aligned price. A ruled availability row pairs a written count with five marks when five or fewer seats remain.
- **Retry button** is a compact indigo control with a 44px minimum height. Hover deepens the fill and keyboard focus draws an indigo outline with a 3px offset.

## Do's and Don'ts

### Do:

- Do retain the subject, location, price and written availability across column counts.
- Do preserve the image area with the placeholder fill if the photograph fails.

### Don't:

- Don't use green seat marks alone to communicate availability.
