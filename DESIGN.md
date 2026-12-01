---
name: After School
description: A cobalt attendance circle ties together lesson discovery and booking.
colors:
  ground: "#f6f7fb"
  paper: "#fff"
  ink: "#121a30"
  ink-muted: "#4e5871"
  line: "#dbe0ef"
  placeholder: "#e7eaf5"
  register: "#263bd6"
  register-ink: "#fff"
  register-muted: "#e3e7ff"
  register-line: "#9ba7c9"
  accent-soft: "#e9edff"
  availability-ink: "#2d5d42"
  availability-mark: "#477c58"
  availability-ground: "#f0f9f2"
  error-ink: "#8b283b"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 6.25vw, 5.8rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontSize: "3.55rem"
    fontWeight: 780
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  section-title:
    fontSize: "clamp(1.875rem, 3.15vw, 2.75rem)"
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  title:
    fontSize: "1.45rem"
    lineHeight: 1.15
  total:
    fontSize: "1.75rem"
    fontWeight: 750
    lineHeight: 1.15
  price:
    fontSize: "1.24rem"
    fontWeight: 800
    lineHeight: 1.12
  body:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.45
  label:
    fontSize: "0.875rem"
    fontWeight: 650
  availability:
    fontSize: "0.875rem"
    fontWeight: 750
rounded:
  field: "8px"
  panel: "14px"
  tile: "16px"
  hero-photo: "26px"
  pill: "999px"
  circle: "50%"
spacing:
  label-gap: "4px"
  inset-small: "16px"
  grid-gap: "22px"
  gutter: "28px"
components:
  button-primary:
    backgroundColor: "{colors.register}"
    textColor: "{colors.register-ink}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
  button-reverse:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.register}"
    rounded: "{rounded.pill}"
    padding: "8px 22px"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.register}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  cart-toggle:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.register}"
    rounded: "{rounded.pill}"
    padding: "7px 12px"
  checkout-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "7px 12px"
  site-nav-current:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.register}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
  lesson-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
  lesson-availability:
    backgroundColor: "{colors.availability-ground}"
    textColor: "{colors.availability-ink}"
    typography: "{typography.availability}"
    rounded: "{rounded.pill}"
    padding: "5px 9px"
  attendance-mark:
    rounded: "{rounded.circle}"
    height: "21px"
    width: "21px"
---

# Design System: After School

## Overview

**Creative North Star: "The Attendance Circle"**

The cobalt circle connects the wordmark and class photography. Cool, pale surfaces frame the photos, and near-black Bricolage Grotesque keeps booking details legible.

The course catalogue carries over the school register's consistent order. Each card keeps its subject, location, price and written availability easy to find.

**Key Characteristics**

- Cobalt circle and action accents on cool, pale surfaces.
- Tight Bricolage Grotesque headings and subject photography.
- Written availability and steady alignment for prices and quantities.

## Colors

- **Cobalt Register** colors the attendance circle, primary actions and focus outlines. White and pale blue carry text on the cobalt browse band.
- **Soft Cobalt** fills the course and cart introductions, active navigation and cart control.
- **Cool Ground**, **White Paper** and **Field Rule** distinguish the page, panels and dividers. Near-black and muted ink separate primary details from supporting copy.
- **Availability Green** pairs dark text and a dot on a pale green badge. Sold-out badges use the neutral palette. Error ink marks invalid checkout fields and messages.

**The Written Availability Rule.** Give the number of spaces or the sold-out state in text alongside the dot.

## Typography

Bricolage Grotesque runs from the wordmark through the form labels. The landing display uses weight 800 and a fluid size. Course and cart headings step down to 3.55rem, then 2.85rem at 42rem. Lesson cards and checkout use 1.45rem titles, with 1rem body copy and 0.875rem supporting labels.

**The Tabular Numerals Rule.** Set catalogue totals, lesson prices and cart figures with tabular numerals.

## Layout

The 77rem container uses 28px side gutters, reducing to 16px at 42rem. The course grid moves from three columns to two at 63rem and one at 42rem. Its 22px gap drops to 15px in one column. The cart and checkout stack at 58rem. The landing hero and featured gallery stack at 42rem.

## Elevation & Depth

Tonal changes and 1px dividers distinguish surfaces. The hero layers its photograph over the cobalt circle. Keyboard focus draws a 2px outline, with a 3px offset on actions and a 2px offset on fields.

## Shapes

The cobalt attendance ring appears in the wordmark and at a larger scale behind the hero photograph. Pills identify actions, navigation and availability. Cards and panels use 14px or 16px corners. Fields use 8px corners.

## Components

- **Actions** use cobalt fill for primary buttons, white fill on the cobalt band and a cool outline for cart removal. They press inward with a short transform. The landing and course photos use reduced-motion-aware transitions.
- **Navigation** uses a sticky white header with pill-shaped links and a cart control. The bag shows the place count and switches to a labelled back arrow in the cart.
- **Lesson cards** pair a 1.8 aspect-ratio image and availability badge with subject, location, price and a lower action row. The neutral placeholder holds the image area if the photo fails.
- **Fields and panels** use white surfaces and a cool border. Fields and sort controls share a 44px minimum height. Cart rows use dividers, and the total sits on the cool ground fill.

## Do's and Don'ts

### Do

- Do retain the subject, location, price and written availability across column counts.
- Do give icon-only controls an accessible name and keep keyboard focus visible.
- Do preserve the photo area with the placeholder fill if the image fails.
