# Product pages

The Product level is modfox's voice on a product's own skin: a landing page
that sells something, made by someone who draws. It keeps the core (B612 in
sentence case, pencil linework, the pop, sound). Fishing Pond's landing page
was the reference, and predates this version: its handwritten titles and notes
are what changes.

## The page

1. **Nav.** Sticky, plain: the wordmark, two or three links, one primary
   button ("Sign in", "Get started"). Solid `--paper` with a `--rule` hairline.
2. **Hero.** Centred: a big B612 headline, its key words in the accent if
   anything (never handwritten), a lede
   of about 52 characters a line, two buttons (primary and secondary), and a
   small note under them if needed.
3. **The demo stage.** The product, working, under the hero: a live mock (not a
   screenshot) in panels framed in pencil. Say what matters in the copy beside
   it, not in handwritten notes pointing at it.
   It loops quietly; under reduced motion it holds still and complete.
4. **How it works.** Three steps, each a numeral in B612 and a small pencil
   sketch with hatching.
5. **Features.** A grid of items, three across (two, then one, narrower): an
   icon on a soft tile, a short heading, one muted line. Open, no boxes.
6. **A data graphic,** where it says something true: hand-drawn (a tally of
   pencil dots, a sketched chart) with a legend in labels, mono for numbers.
7. **The closing call.** A doodle, a plain question in B612 ("Ready to stock
   your pond?"), and the two buttons again.
8. **Footer.** Links, language, small print. The settings gear (Theme,
   Sound) floats in the bottom-right corner, not here.

## The details

- **Section titles** are B612, about 40px (32px on phones), with no eyebrow
  unless it tells the reader something. One idea per section.
- **Buttons** are crisp instruments here: rounded (about 13px), 44–48px tall,
  B612 700 in sentence case, a 1.5px border; the primary filled with the
  product's primary colour. Hover: the accent, and a 1px lift at most.
- **Icons** can be a standard line set (Lucide or similar), one colour, on a
  rounded tile. Illustrations (doodles, the bobber, the speaker) stay
  hand-drawn.
- **Copy** is plain: aim for a reading grade of 8 or below. Handwriting only
  in illustrations. See [writing.md](writing.md) for how a product
  page's words describe it.
- **Motion** is sparse: the demo's instrument motion (a line sliding up in
  200ms, no fade), the pop-out card's pop, and nothing on load. The pencil
  doesn't draw the page in.
- **Accessibility:** 44px targets, the demo `aria-hidden` when it's decoration,
  real buttons for anything interactive in it, colour never the only signal.
- **Meta:** Open Graph and Twitter cards, `hreflang` for translations,
  structured data (JSON-LD) for the product.
