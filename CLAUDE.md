# CLAUDE.md

willsonsmith.com: Willson Smith's personal site, built with Astro. One page
(`src/pages/index.astro`) at modfox's **Site** level, in modfox-kit 0.15's
language (2026-12-22): one centred column on plain paper, at most 20
modules; the name with a bio under it and the avatar beside them; then
three sections set apart by space, not rules, each with its text on the
left and its constellation drawn in pencil beside it; a short footer.
B612 in sentence case (mono for numbers only), Newsreader for the reading
text, graphite at night. Deployed by Netlify from `main` (`netlify.toml`),
so merging to `main` ships it.

The copy is in `src/content/index/`: `Intro.md` (order 1) is the bio under
the name, not a section; the rest are the sections, in `order`. Each
section's anchor keeps its first name (`#sheet-n`), so old links land.

## Commands

| Command | What it does |
| --- | --- |
| `bun run dev` | Subset the fonts, then the Astro dev server |
| `bun run build` | Subset the fonts, then build to `dist/` (Netlify runs `npm run build`) |
| `bun run check` | `astro check`: types and Astro diagnostics. Must pass |
| `bun run fonts` | `scripts/subset-fonts.ts`: subset Newsreader, B612 and B612 Mono to the characters the page uses. Re-run after changing text |
| `bun run update:guidance` | Refresh the `modern-web-guidance` skill (its instructions and `skills-lock.json`); review the diff in a PR |

## The brand (modfox-kit)

The brand's rules are in `brand/`, copied from **modfox-kit** (`kit.json`: the
version, and the paths the kit owns here, `brand/` and
`.claude/skills/modfox-brand/`). The `modfox-brand` project skill loads for UI,
design or motion work and points at them: start at `brand/README.md`. Don't
edit the kit-owned paths here; change them in modfox-kit and update this repo
with the global `modfox-kit` skill.

This site follows the brand with its **own implementation**, not the kit's
`src/kit/` (the project skill's pointers to `src/kit/` don't apply here):

- `src/styles/modfox-tokens.css`: modfox's vellum skin, vellum by day and
  graphite at night (the kit's values, 0.15), under the older token names
  (`--red`, `--blue`), plus the kit's `--raised`, `--surface`, corners by
  role and `--lift`.
- `src/styles/sheet.css`: the page column, the type scale, the top, the
  sections, the drawings, the footer.
- `src/scripts/pencil.ts`: each constellation's lines redrawn in pencil
  (Rough.js, the kit's sketch stroke) and drawn on as its section arrives,
  over the clean SVG lines as the fallback; and the avatar's shade-in.
- `src/layouts/Sheet.astro`, `src/data/figures.ts`, `src/content/`: the page's
  structure and copy.

The web guidance and browser support (kit 0.9.0 on):

- **Modern web guidance.** The `modern-web-guidance` skill
  (`.agents/skills/`, linked from `.claude/skills/`, pinned in
  `skills-lock.json`) is searched for HTML, CSS and client-side script.
  The brand wins on look, motion and sound; the guidance on platform use,
  accessibility and fallbacks ("The web guidance" in `brand/README.md`).
  Its guides are fetched live; the skill's own instructions are refreshed
  with `bun run update:guidance`, on a branch, the diff reviewed in a PR.
- **This site's Baseline target is Baseline Widely available.** A feature
  that's only Newly available is used with feature detection and a fallback
  that keeps the thing working. **No polyfills**, even where a guide says to
  load one: write that fallback instead (Rough.js is the one runtime
  dependency).

## Git

Branch from `main`; never commit to it directly. Commit at green checkpoints
(`bun run check` and `bun run build` passing), conventional-style messages.
Push and open PRs freely; merging waits for the user, since it deploys.
