# Pages

Read this when putting a page together at the Site level: what each kind of
page holds, in what order, at what size. modfox.ca is the reference (its own
`TEMPLATES.md` has the site's class names); the style guide's Site page
(`src/guide/site.html`) shows the patterns working. Sizes are in modules
(`--m`, 50px, 40px on phones) where they're layout, and px where they're type.

## The type scale

Every page uses the same few sizes, so moving between pages never changes
what a heading looks like.

| Role                                         | Style                                                    | Kit class        |
| -------------------------------------------- | -------------------------------------------------------- | ---------------- |
| Page title                                   | B612 400, `clamp(32px, 5cqi, 44px)`, line-height 1.12    | `.page-title`    |
| Section heading                              | B612 700, 24px, line-height 1.25                         | `.section-title` |
| An item's name (an essay, a project, artist) | The section heading's size and weight                    | `.section-title` |
| Reading text                                 | The serif, 19px, line-height 1.6, at most 34em           | `.reading`       |
| Meta (a date, "Writing · date")              | B612 13px, `--ink-2`                                     |                  |
| The way on ("Continue reading →")            | B612 700 17px, `--accent`, its arrow nudged 3px on hover |                  |
| Small print (an off-site address, a caption) | B612 15px                                                |                  |

The serif is for long reading only: essays and pages of prose. Everything
else is B612. A project self-hosts the face (modfox.ca uses Newsreader); the
kit's `--font-serif` falls back to Georgia until it does.

## The column

One column on every page, the width of an essay's: modfox.ca's is at most 20
modules (1000px), rounded down to whole modules, its sections laid out on
the module's lines. Sections are open, set apart by space (about 1.5 modules
on modfox.ca), never by rules. On a phone the column fills the screen.

## A home section

One pattern for each part of a personal site's home page (writing, software,
commissions), so they read as a set:

1. **A drawing** beside the heading: a pencil illustration (illustration.md),
   about two modules wide, its bottom edge on the heading's baseline (the
   drawing's ledge, foot or frame meets the text's line). Check a new
   drawing in a browser against the heading.
2. **The heading**, at the section heading's size.
3. **A line or two** saying what the section holds, in the reader's words.
4. **A way on**: "See the software →", in the accent.

The heading, text and way on start on the same module line in every
section, so they line up down the page. On a phone each drawing sits small
(1.5 modules) above its heading.

## An index page

A part of the site with many items (essays, projects, commissions):

1. **The title** (`.page-title`), then an intro in the reading serif, 0.4em
   below it: the same line the home section uses.
2. **The items**, a module below, each led by its name at the section
   heading's size: an essay's date, title, subtitle (serif italic) and
   summary; a project's name, what it is, and its address; a piece of art,
   placed on module lines, captioned with the artist's name.
3. **A page's asks** (a way to get in touch, a link elsewhere) after the
   items, in one plain line, or in the intro as a link.

## An entry (an essay, a project)

1. **A cover:** meta linking back to its index ("Writing · date"), the title
   at the page title's size, a subtitle or what it is, and its drawing beside
   them on a wide column (below them on a phone).
2. **The text** in the reading serif. An essay's sources are footnotes, set
   as notes after their paragraph (B612 13px, a rule on the left) and moved
   into the margin, level with their paragraph, where the column has room.
3. **A plain link back** at the end ("More writing").

## A plain page (About)

The title, 0.4em above the first paragraph, then paragraphs in the reading
serif. Later parts get a section heading and, if it helps, a line.

## Shared pieces

### A definition

A word the reader may not know, defined where it's used: the word keeps a
dotted underline and opens a pop-out card (components.md) on hover, focus or
tap, with the word as the card's name and its definition in B612 15px under
a dashed rule. It's a `<button>` holding a `<dfn>`. Keep the definitions in
one glossary, and fail the build on a word that isn't in it.

### A faded preview

A piece's opening (its first paragraph, never a summary) standing for the
whole, fading out over its last three lines. Fade it with a mask, so it fades
into either theme's paper; never a coloured overlay. Always follow it with a
way on ("Continue reading →"), and stretch that link's hit area over the
paragraph: a click anywhere on it follows the link, with one link and one
tab stop. A link inside the paragraph sits above the stretched area.

### Off-site links

A link that stands alone and leaves the site (a project's address, an
artist's name) opens in a new tab, ends in ` ↗` (hidden from screen
readers), and is B612 15px in `--ink-2`, turning the accent on hover. Links
on the site never get the arrow, and nor do links inside a sentence: they
keep their underline (README.md, "Links").

### Pencil drawings

Line only, under about ten strokes, the accent sparingly. Each stroke is a
`path[data-stroke]` in a clean SVG; `sketchArt()` (sketch.ts) redraws them in
pencil and keeps the clean SVG as the fallback. Strokes don't scale with the
drawing (`vector-effect: non-scaling-stroke`): 1.7px clean and 1.4px in
pencil, so every drawing on a page has the same line weight whatever its
size. Draw the drawings on one page at about the same visual size, tilted
about −3°. See [illustration.md](illustration.md).

### Share cards

Every page has a 1200×630 card for link previews, drawn at build time in one
style: the page's title (and its line, or an essay's kicker), in B612, in a
column on the left, the section's drawing on the right, and the site's
wordmark and the page's address at the foot. A new page needs no design
work: it gets a card from its title and line. Size the smallest text so it's
still about 14px when a card is shown 600px wide. modfox.ca's
`share-cards.ts` draws them with vips.

### Moving between pages

No page transitions: a page simply loads. modfox.ca tried cross-document
view transitions and took them off.
