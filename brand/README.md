# The modfox brand

Every modfox app is **calm, exact and plainly worded**: B612 in sentence case,
crisp controls on quiet paper, space between things instead of lines, and a
pencil for the few things made by hand: the edges of what pops out, lines
drawn on, art shaded in.

The drafting table is where the brand came from, and what's left of it is
the useful part: the module as a measure, the question of _instrument or
hand_, and the pencil. The rest (the grid behind the page, the paper sheet,
labels in mono capitals, "Sheet N of M", handwritten notes) was tried and
taken off as noise.

The brand is in two parts:

- **The core** is the voice, and every modfox app has it: the type in
  sentence case, the question of _instrument or hand_, pencil linework,
  pencil-test motion, quiet sound, and the sketched illustrations. It's what
  makes a page recognisably modfox's.
- **The skin** is the palette and the surfaces. modfox's own skin is
  **vellum** by day and **graphite** at night. A product can wear its own skin
  (its own colours, a dark default) and still be modfox, as long as it keeps
  the core and fills the same colour roles. See [skins.md](skins.md).

Only the values marked **exact** below are fixed. Everything else is a
principle to apply.

## The one question: instrument or hand?

Every mark on the page was made with one of two kinds of tool. Decide which
before you draw anything; most other decisions follow.

|           | **Instrument**                                              | **Hand**                                                                                                                                         |
| --------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Made with | Ruler, compass, plotter                                     | Pencil, freehand                                                                                                                                 |
| Looks     | Crisp and exact: plain CSS                                  | Slightly irregular: Rough.js lines                                                                                                               |
| Moves     | Smoothly and briefly, or not at all                         | In held drawings, like a cartoon pencil test                                                                                                     |
| Sounds    | Silent (a pressed control clicks)                           | Like what drew it: pencil, eraser, a cartoon boing or pop                                                                                        |
| Typical   | Text, borders, inputs, tables, nav, text links, focus rings | The edges of things that pop out (cards, menus, trays, plates), lines drawn on, art shaded in, placeholders, illustrations, a boxed button's box |

**Controls read as instruments, but a boxed button's box is drawn by hand:**
a rounded box sketched in pencil, over a crisp rounded border as the
fallback, with its label in B612. Beyond that, the hand is for things being
made or arriving. **It isn't for commentary:** no handwritten notes,
annotations or titles in an interface.

## How much brand an app gets

Pick a level for each app, or for each screen of a larger one, and name it when
you start. Going a level too high is the most common mistake.

| Level       | For                               | What it gets                                                                                                                                                                                                                                                                          |
| ----------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Site**    | Personal sites, showcases         | The most hand: art shaded in, with tape where it's someone's picture; pop-out cards; lines drawn on as they're reached; illustrations; the full set of sounds. Open sections on plain paper, separated by space. modfox.ca is the reference                                           |
| **Product** | Product and landing pages         | The core on the product's own skin (often dark first). A flat background with a faint grain, open sections separated by space, a live demo framed in pencil, crisp rounded buttons, an icon set, one idea per section. Sound: clicks, dialogs and cards. See [product.md](product.md) |
| **App**     | App shells, light apps, tools     | The skin and type, the module as the measure, floating surfaces raised above the paper, pencil edges on what pops out (trays, cards, menus, windows), pencil-test motion for transient surfaces. Sound: clicks, dialogs and cards only. Studio is the reference                       |
| **Quiet**   | Dense tools, forms, tables, admin | The skin, type, focus ring, and what the accent and note colours mean. At most one hand-drawn accent per screen. Instrument motion only (`<html data-level="quiet">`). No sound, or clicks at most, off by default                                                                    |

At every level you should still be able to tell the app is modfox's from its
type, its plain words and its pencil.

## Layout: plain paper, space between things

There's no grid behind the page and no sheet laid on it: content sits on the
paper. Sections are separated by space; a line goes in only where space
can't tell a thing from what supports it. The module (below) is still the
measure, but it's never drawn. See [layout.md](layout.md).

## The core: exact values

**Type (exact).** Three families, self-hosted, and a serif for long reading:

| Family     | Token          | Weights  | Role                                                                           |
| ---------- | -------------- | -------- | ------------------------------------------------------------------------------ |
| B612       | `--font-sans`  | 400, 700 | Everything you read: body, names, headings, labels, buttons                    |
| B612 Mono  | `--font-mono`  | 400      | Numbers only: counts, measurements, specs, code                                |
| Caveat     | `--font-hand`  | 500      | Rare. Short fixed strings in illustrations and the live mark (see below)       |
| Newsreader | `--font-serif` | 400–700  | Site level, long reading only: essays and pages of prose. The project ships it |

- **Sentence case everywhere.** No capitals for labels, buttons, nav,
  eyebrows or headings. Ask what a capital is solving for; a label is already
  set apart by its size and weight.
- **Labels**: B612 700, 12px, the secondary ink, no tracking: field names,
  column headers, a group's heading, metadata.
- **Buttons**: B612 13px, sentence case. The label is a verb and an object
  ("Add note", "Show more"), in the words someone would use to ask for it. A
  button with a label has no icon.
- **Body**: sans 15px, `line-height` 1.55–1.6. Numbers and specs: mono
  11–12px. Long reading: the serif at 19px, `line-height` 1.6, at most 34em
  (`.reading`).
- **Headings are B612**, in one scale: a page's title 400 at 32–44px
  (`.page-title`), a section's heading and an item's name 700 at 24px
  (`.section-title`). Only the wordmark and a Product hero are bigger. See
  [pages.md](pages.md).
- **Handwriting is for short, fixed strings you wrote**, never user data,
  anything long, a title or a note. It survives in illustrations (the
  speaker's words) and the live mark's "live".
- `h1`–`h3` get `text-wrap: balance`.

**The module (exact).** One length, `--m` (50px, 40px when narrow), measures
sizes and spacing at the Site and App levels, with a minor step every fifth.
Sizes are whole modules or fifths where it's easy. It's never drawn.

**Corners and shadows (exact).** Shape follows role, not size: **3px** for
small marks, **6px** for buttons and chosen segments, **8px** for fields and
cards, **10px** for trays, menus, windows and plates. Never pills. Shadows are
barely there: a hairline and a 3px blur at most, and only on what floats.

**Surfaces (exact in meaning).** Where the page is the app's own paper, what
floats over it (trays, cards, menus, windows, dialogs) is **raised**: lighter
than the paper (`--raised`, see [skins.md](skins.md)). On paper, a surface the
colour of paper disappears.

**The beat (exact).** Hand-drawn motion runs at **12 drawings a second**
(≈83ms), holding each pose (`steps(1, end)`), never tweening. Instrument motion
is smooth, `ease`, at most 200ms. Sounds land on drawings too. See
[motion.md](motion.md).

**The colour roles (exact in meaning, not value).** Every skin fills the same
roles; see [skins.md](skins.md). Two of them carry meaning everywhere:

- **The accent** (modfox's red pencil) marks what's _happening_ or what you're
  _pointing at_: live status, hover, errors, the one thing that needs
  attention. Spent on decoration, it stops meaning anything.
- **The note colour** (modfox's blue pencil) is modfox's own mark: the
  keyboard focus ring, and, in a tool, the marks someone leaves on a page.

**Links (exact).** In running text, a link is underlined. A link that stands
alone (a name, a nav item, an address with ↗) is plainly a link by where it
sits, so it's underlined on hover only. Anything that acts on the page is a
button, not a link.

**Where things go.** A control lives with what it acts on, and with things of
its kind: where you are, what you're looking at, what you can do, a mode.
Before adding one, name its kind; don't add it beside whatever was added last.

## Sound

What's drawn by hand makes a sound, quietly: a pencil as things are shaded in
and long lines drawn, an eraser, a cartoon boing as a dialog springs open and a
pop as a card does. Pressing a control clicks, down and up with the hand.
**Sounds react to what's seen**, landing on the drawing where something visibly
happens. Nothing plays before the visitor's first press, so a sketched speaker
beside a "Turn on sound" button invites one. See [sound.md](sound.md).

## Never

- Use capitals for labels, buttons, nav or headings.
- Darken the page behind a dialog. Wash it out with the paper colour at 70–85%.
- Give a modal dialog no backdrop, or a window one. Only windows can be dragged.
- Draw a grid behind the page, or rules between sections where space will do.
- Use gradients, glassmorphism, glows, or a shadow heavier than a hairline and
  a 3px blur.
- Round things by size instead of role, or make pills and soft bubbles.
- Fade something in from nowhere. It grows out of what opened it, or it's
  drawn on.
- Tween hand-drawn motion, or make it bounce, spring or ease.
- Make every line hand-drawn. Most lines are instruments.
- Put a pencil or sketch filter on photos or someone else's art. The pencil may
  _reveal_ art, but never sits on top of it.
- Put handwriting in an interface as notes, annotations or titles, or use it
  for runtime text, long text or anything read closely.
- Paint paper-coloured strokes to "erase". Cut it out with a mask.
- Use a colour that isn't a role of the skin.
- Tilt instrument things. Small hand-drawn things sit about 1° off square (at
  most 1.5°); illustrations about −3°. A button tilts only as part of an
  illustration, and then with it.
- Play a sound before the visitor has pressed something, louder than a pencil,
  or for something nobody saw happen.
- Use drafting words as decoration: "Sheet 2 of 3", zone numbers, datums,
  made-up measurements. A placeholder may still say "In progress".

## Always

- Give every hand-drawn line a plain CSS version underneath: for no script, for
  reduced motion, and in case the drawing layer fails.
- Under `prefers-reduced-motion`, show the end state at once.
- Give every pointer action a keyboard version. Anything that opens on hover
  also opens on `:focus-visible` and closes on Escape.
- Make the focus ring 2px in the note colour, offset 3px.
- Never put something _only_ in a hover surface: touch has no hover.
- Treat fetched extras (live status, counts) as enhancements.
- Name things in the reader's words: what someone would say to ask for it,
  not the metaphor behind it or how it works underneath.
- Ask what each thing on the page is solving for. If something else already
  does that job, it goes.

## The web guidance

modfox projects carry the `modern-web-guidance` skill: for HTML, CSS and
client-side script, search it before writing (a dialog, a form, a popover,
dark mode, performance). It and the brand meet often, so:

- **The brand decides how things look, move and sound:** the level, the
  skin, the layout, pencil or crisp, timing and poses, sound, and which
  controls a page has (the settings gear holds the theme and sound).
- **The guidance decides how the platform is used:** native elements
  (`<dialog>`, popovers), accessibility, focus, forms and validation,
  performance, security, and fallbacks.
- **Where a guide's pattern carries values** (a duration, an easing, a
  look), take its mechanics and the brand's values. Motion is where they
  differ most: [motion-and-the-web.md](motion-and-the-web.md).
- **Where the kit departs from a guide on purpose, it says so** in the
  code's header comment and in these files, with the reason (the kit
  closes its menus and dialogs itself, so they can animate shut).

**Browser support** (CLAUDE.md states it as the project's Baseline target,
where the guidance looks for it). Baseline widely available: use freely. Newly
available: use with feature detection, and a fallback that keeps the
thing working (the menu is a popover where there are popovers, a fixed box
where not). Limited availability: only as an enhancement nothing depends
on. No polyfills, even where a guide says to load one: write the fallback
instead (the kit's one runtime dependency is Rough.js).

## The rest

| File                                           | Covers                                                                                     |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------ |
| [skins.md](skins.md)                           | The colour roles, the vellum/graphite skin, making a product skin                          |
| [layout.md](layout.md)                         | Plain paper, space between sections, the module as a measure, grain                        |
| [pages.md](pages.md)                           | Site-level pages: the type scale, home sections, index pages, entries, shared pieces       |
| [linework.md](linework.md)                     | Rough.js levels, drawing lines on, the one pencil, the pencil-grain filter                 |
| [motion.md](motion.md)                         | Pencil-test rules, the pop, shading in, erasing, instrument motion                         |
| [motion-and-the-web.md](motion-and-the-web.md) | Where hand-drawn motion departs from the web guidance, and where it doesn't                |
| [components.md](components.md)                 | Plate, toolbar, hover label, placeholder, pop-out card, dialogs, buttons, inputs, tables   |
| [product.md](product.md)                       | The Product level: hero, framed demo with notes, features, data graphics, the closing call |
| [writing.md](writing.md)                       | The words: rules for every page, habits to avoid, applications, products, personal sites   |
| [sound.md](sound.md)                           | Sound design, browser rules, the sounds, timing with animation                             |
| [illustration.md](illustration.md)             | The sketched illustration style; the speaker                                               |

The kit's code (`src/kit/`) implements all of it; the style guide
(`bun run dev`) shows it working.

## Before you finish

- [ ] Picked a brand level and stuck to it
- [ ] Decided instrument or hand for each new thing, and drew, moved and voiced it to match
- [ ] Only the skin's colour roles, checked in both themes
- [ ] Sentence case everywhere; B612 for words, mono only for numbers
- [ ] Space between sections, no grid; corners by role, shadows barely there
- [ ] Headings in the one scale; the serif only for long reading
- [ ] Every control with its own kind, named in the reader's words; checked at narrow widths
- [ ] Hand-drawn things have a CSS fallback, and reduced motion shows the end state
- [ ] Keyboard and screen-reader equivalents for anything on hover
- [ ] Every dialog is a modal (backdrop, not draggable) or a window (no backdrop, draggable)
- [ ] Sounds fit the level, land on a drawing, cancel with their animation, and stay quiet
- [ ] Wrote the words to [writing.md](writing.md): each line says what something is, with the context before the choice
- [ ] Searched modern-web-guidance for the platform parts, kept the brand's values, and wrote down any departure
