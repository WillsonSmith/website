# Layout

## Plain paper, space between things

Content sits on the paper (`--paper`). There's no grid drawn behind it and no
sheet laid over it: both were tried on modfox.ca and taken off as noise.

- **Sections are open,** separated by space and their headings, not by rules
  or boxes: about 88px apart (64px on phones) on a page, less in an app.
- **A line only where space fails.** Where space alone can't tell a lead from
  what supports it, a faint, short line beside the lead is fine: a mark
  beside the thing that leads, never a border around the support.
- **Floating surfaces are raised.** Where the page is the app's own paper,
  trays, cards, menus, windows and dialogs use `--raised`, a step lighter than
  the paper, so they don't vanish into it.
- **Even spacing reads as calm.** Things of one kind (a row of avatars, a set
  of cards) sit on an even grid with equal gaps. Don't offset them to say
  "random" or "playful"; if the order means nothing, say so in words.

In the kit: `.page` is the column (about 1080px, side padding that grows
with the screen) and `.section + .section` is the space between sections. A
personal site's own pages, and their type scale, are in [pages.md](pages.md).

## The module

The module (`--m`) is still the measure at the Site and App levels: sizes and
gaps in whole modules or fifths where it's easy. It's never drawn. A content
column of about 1080px on a page, with `max(16px, 4vw)` side padding.

## Product pages

The page is `--paper`, flat, with a faint film grain fixed over the whole
viewport (`--grain`, about 3% light, 5% dark): texture without lines. Only the
framed demo and the odd panel get an edge (in pencil). See
[product.md](product.md).

## What went

The grid as a drafting table, the paper sheet over it, its sketched edge, the
drawing frame (double rule, zone numbers, title block) and "Sheet N of M"
sections. If an app needs a visible grid for its own work (a layout tool, say),
that grid belongs to the app's content, not to the brand.
