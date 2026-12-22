# Skins

A skin is a palette: values for the colour roles below, in both themes. The
core (type, linework, motion, sound) never changes; the
skin does. modfox's own skin is **vellum** by day and **graphite** at night,
and it's the default. A product can wear its own skin and still be modfox.

## The roles

Every skin defines every role, for light and dark. Components only ever use
roles, never raw colours, so a page re-skins by swapping one file.

| Role          | Token                | What it is                                                                                                 |
| ------------- | -------------------- | ---------------------------------------------------------------------------------------------------------- |
| Page          | `--paper`            | The background content sits on                                                                             |
| Raised        | `--raised`           | What floats over the app's own paper: trays, cards, menus, windows, dialogs. A step lighter than the paper |
| Surface       | `--surface`          | A solid face: panels and plates sitting in the page, covering what's beneath                               |
| Sheet         | `--sheet`            | _Kept for older projects:_ the paper sheet over the grid. Same as `--paper`                                |
| Ink           | `--ink`              | Lines and body text                                                                                        |
| Secondary ink | `--ink-2`            | Labels and secondary text                                                                                  |
| Rule          | `--rule`             | Light dividers, dashed outlines, placeholders                                                              |
| Faint         | `--faint`            | Selected rows, the keyboard's row in a menu                                                                |
| Grid          | `--grid`, `--grid-2` | _Kept for older projects:_ grid lines. The brand no longer draws a grid                                    |
| Accent        | `--accent`           | What's _happening_ or what you're _pointing at_: hover, live, errors. modfox's red pencil                  |
| Note          | `--note`             | modfox's own mark: the focus ring, and marks someone leaves in a tool. modfox's blue pencil                |
| Wash          | `--wash`             | A modal dialog's backdrop: the page colour at 70–85%, never darker                                         |
| Grain         | `--grain`            | Opacity of the film-grain texture (Product level), about 0.03 light, 0.05 dark                             |
| Tape          | `--tape`             | Masking tape on a picture of art (Site level): it belongs to the art, not the interface                    |

A product may add its own roles (a primary button fill, status colours,
rarity tiers); name them for what they mean, and give each both themes.

## Vellum and graphite (modfox's skin)

The default. By day pale vellum, at night **graphite**: the same drawing
inverted, vellum-pale lines on a cool dark grey, near the day's ink. The
dark theme mirrors the light one role for role, at about the same contrast
(ink, secondary ink, rule, both pencils). Never grey-on-black, and never a
colour of its own: the night sheet is the day sheet turned over.

| Role                  | Vellum (light)          | Graphite (dark)         |
| --------------------- | ----------------------- | ----------------------- |
| `--paper`             | `#e9eeeb`               | `#2a2f32`               |
| `--ink`               | `#2e353b`               | `#e9eeeb`               |
| `--ink-2`             | `#4f585e`               | `#b3bcb8`               |
| `--rule`              | `#9aa3a8`               | `#6b7478`               |
| `--faint`             | `rgb(47 93 138 / .22)`  | `rgb(143 188 230 / .2)` |
| `--grid` / `--grid-2` | ink at 7% / 14%         | ink at 6% / 13%         |
| `--accent`            | `#b83a2e` (red pencil)  | `#f2806f` (red pencil)  |
| `--note`              | `#2f5d8a` (blue pencil) | `#8fbce6` (blue pencil) |
| `--sheet`             | `--paper`               | `--paper`               |
| `--surface`           | `--paper`               | `--paper`               |
| `--raised`            | `#f7f9f8`               | `#343a3d`               |

`--red` and `--blue` remain as names for the two pencils in this skin.

## Making a product skin

1. **Start from the meaning, not the colours.** Pick the page, ink and the two
   pencils first: an accent for "happening / pointing at", and a note colour
   for the focus ring and modfox's own marks. They must be distinct, and the accent must stay rare.
2. **Fill every role, in both themes.** Decide which theme is the default:
   products are often dark first (set it before first paint). The settings
   gear's menu offers Auto, Light and Dark (settings.ts). Keep `<meta name="theme-color">` in step with `--paper`,
   and put `<meta name="color-scheme" content="light dark">` before
   `THEME_SCRIPT` (theme.ts keeps it in step with the choice).
3. **Keep it muted.** No neon, no gradients. Contrast for body text at least
   WCAG AA; check the secondary ink and labels too.
4. **Put it in the project, not the kit:** `src/skin/<name>.css` (start from a
   copy of `src/kit/skins/harbour.css`), loaded instead of `vellum.css`.
   `src/kit/` belongs to the kit and is replaced on update; a project's skin
   is its own. Nothing else changes.

The kit includes an example product skin (`skins/harbour.css`) used by the
Product demo page.
