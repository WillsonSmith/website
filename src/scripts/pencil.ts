// The hand-drawn layer: each section's constellation, its lines redrawn
// in pencil and drawn on as the section arrives.
//
// Every drawing ([data-rough="sketch"]) arrives as clean SVG: each line a
// `path[data-stroke]`. The layout sets `html.hand` before first paint when
// this layer is expected, which hides the clean lines; we confirm with
// `html.hand-ready` once Rough.js has loaded. If we never confirm, the class
// goes and the clean lines come back. Under reduced motion `.hand` is never
// set, so the clean lines simply show.
//
// Timing follows modfox.ca (site/src/sheet/pen.ts, rough.ts, shade.ts):
//
// - One pencil, a whole group at a time. A group is one section: every line
//   in it starts at once, as one gesture. The next group starts when this
//   one is two-thirds done, and nothing waits more than 5s.
// - A group starts the first time it's well into view (above 88% of the
//   viewport). One already scrolled past is put down finished.
// - Strokes reveal in held drawings at 12 a second, one drawing per ~120px,
//   2–12 drawings; with a backlog they hurry (1 + 0.5 per group waiting).
//   A stroke whose drawings would each jump more than ~120px goes on ones
//   (twice the steps, same duration), so long lines don't leap.
// - A line goes along one segment at a time. Rough.js draws a path as one
//   element of separate strokes, two per segment ("gone over twice"), and a
//   dash animation restarts at each stroke, so drawn on as one element
//   every segment would grow at once. splitStrokes splits it; each segment
//   starts on the last drawing of the one before, and its second pass
//   follows two drawings behind.
// - The pencil strokes are the kit's sketch strokes (modfox-kit rough.ts,
//   `sketchPath`): roughness 0.9, bowing 0.8, gone over twice, vertices
//   pinned. They live in the drawing's own SVG units, so they scale with it
//   and never need redrawing on resize.

type Rough = typeof import("roughjs").default;
type RoughSVG = ReturnType<Rough["svg"]>;

const FRAME_MS = 1000 / 12;
const root = document.documentElement;

/** Pencil travel per drawing, in px. */
const PX_PER_DRAWING = 120;
const MIN_DRAWINGS = 2;
const MAX_DRAWINGS = 12;
/** How many drawings a segment's second pass starts after its first. */
const FOLLOW_DRAWINGS = 2;
/** How much quicker each group waiting behind this one makes it draw. */
const HURRY_PER_WAITING = 0.5;
/** How far through a group the pencil moves on to the next one. */
const HANDOFF = 2 / 3;
/** Longest a group waits for the pencil before starting anyway, in ms. */
const MAX_WAIT_MS = 5000;
/** A group starts once its top is above this fraction of the viewport. */
const IN_VIEW = 0.88;
/** Held drawings to shade the avatar in. */
const AVATAR_DRAWINGS = 5;

/** The kit's sketch stroke (modfox-kit rough.ts, `sketchPath`). */
const SKETCH = {
  roughness: 0.9,
  bowing: 0.8,
  disableMultiStroke: false,
  preserveVertices: true,
};

/** A stable seed per element, so a redraw keeps the same wobble. */
function seedOf(key: string): number {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (Math.abs(h) % 2147483646) + 1;
}

/** One drawing: a section's constellation. */
type Item = {
  el: HTMLElement;
  drawn: boolean;
  /** the pencil strokes, one per segment and pass, in drawing order */
  paths: SVGPathElement[];
};

/** Everything that draws together: one section. */
type Group = { el: Element; items: Item[]; queued: boolean; since: number };

/**
 * Split each path in `g` into one path per stroke (each starts with its own
 * `M`), tagged with its segment (`data-side`) and pass (`data-pass`), so a
 * line can be drawn along one segment at a time instead of all at once.
 *
 * @param passes - Strokes per segment: 2 for Rough.js multi-stroke, else 1.
 */
function splitStrokes(g: Element, passes: 1 | 2): void {
  for (const path of [...g.querySelectorAll("path")]) {
    const strokes = (path.getAttribute("d") ?? "").split(/(?=M)/).filter((d) => d.trim());
    if (strokes.length < 2) continue;
    strokes.forEach((d, i) => {
      const stroke = path.cloneNode() as SVGPathElement; // keeps its stroke settings
      stroke.setAttribute("d", d);
      stroke.dataset.side = String(Math.floor(i / passes));
      stroke.dataset.pass = String((i % passes) + 1);
      path.before(stroke);
    });
    path.remove();
  }
}

/**
 * Give a drawing's clean lines their pencil copies: each `path[data-stroke]`
 * gets a `.sketch__pencil` group beside it, in the same SVG units, split
 * into strokes ready to draw on. The clean line stays (hidden by `.hand`)
 * as the fallback.
 */
function makeItem(el: HTMLElement, rough: Rough): Item | null {
  if (el.dataset.rough !== "sketch") return null;
  const svg = el.querySelector("svg");
  if (!svg) return null;
  const rc: RoughSVG = rough.svg(svg);
  const base = seedOf(el.dataset.seed ?? "sketch");
  const paths: SVGPathElement[] = [];
  [...el.querySelectorAll<SVGPathElement>("path[data-stroke]")].forEach((clean, i) => {
    const g = rc.path(clean.getAttribute("d") ?? "", {
      ...SKETCH,
      seed: base + i * 7,
      stroke: "currentColor",
    });
    g.setAttribute("class", "sketch__pencil");
    g.setAttribute("aria-hidden", "true");
    splitStrokes(g, 2);
    clean.after(g);
    paths.push(...g.querySelectorAll("path"));
  });
  return { el, drawn: false, paths };
}

/** Hide a stroke fully, ready to be drawn on. */
function blank(path: SVGPathElement) {
  const len = path.getTotalLength();
  path.style.strokeDasharray = `${len} ${len}`;
  path.style.strokeDashoffset = `${len}`;
}

/** Held keyframes for `drawings` drawings. */
function held(drawings: number, at: (t: number) => Keyframe): Keyframe[] {
  const frames: Keyframe[] = [];
  for (let i = 0; i <= drawings; i++) frames.push({ ...at(i / drawings), easing: "steps(1, end)" });
  return frames;
}

/**
 * Shade something in: a diagonal edge crosses it in held drawings, with a
 * band of pencil hatching riding the edge. The hatching only reveals; it's
 * gone once the picture is in. Returns when it ends, delay included, in ms.
 *
 * The avatar isn't hidden first (it's real content): it's simply visible
 * once its animation ends.
 */
function shade(
  target: Element,
  hatch: HTMLElement,
  { delay = 0, drawings = AVATAR_DRAWINGS, band: BAND = 0.22 } = {},
): number {
  const span = 1 + BAND / 2;
  const tri = (s: number) => `polygon(0% 0%, ${s * 200}% 0%, 0% ${s * 200}%)`;
  const band = (s: number) => {
    const a = Math.max(0, s - BAND) * 200;
    return `polygon(${a}% 0%, ${s * 200}% 0%, 0% ${s * 200}%, 0% ${a}%)`;
  };
  const duration = drawings * FRAME_MS;
  const timing = { duration, delay, fill: "backwards" as const };

  hatch.style.display = "block";
  target.animate(
    held(drawings, (t) => ({ clipPath: tri(Math.max(0, t * span - BAND / 2)) })),
    timing,
  );
  hatch
    .animate(held(drawings, (t) => ({ clipPath: band(t * span) })), { ...timing, fill: "both" })
    .finished.then((a) => {
      hatch.style.display = "";
      a.cancel();
    });
  return delay + duration;
}

/**
 * Draw one item on now: its strokes, segment by segment, each line starting
 * where the one before ends, so the drawing reads as one gesture. Returns
 * when it ends, in ms from now.
 */
function drawOn(item: Item, hurry: number): number {
  item.drawn = true;
  let start = 0;
  let end = 0;

  /** When the segment being drawn started: its second pass follows from there. */
  let sideStart = start;
  item.paths.forEach((path) => {
    const len = path.getTotalLength();
    const drawings = Math.min(MAX_DRAWINGS, Math.max(MIN_DRAWINGS, Math.round(len / PX_PER_DRAWING / hurry)));
    const duration = drawings * FRAME_MS;
    // Big moves go on ones: twice the held steps over the same duration.
    const steps = len / drawings > PX_PER_DRAWING ? drawings * 2 : drawings;
    const side = path.dataset.side;
    const second = path.dataset.pass === "2";
    const at = second ? sideStart + FOLLOW_DRAWINGS * FRAME_MS : start;
    path
      .animate(
        held(steps, (t) => ({ strokeDashoffset: `${len * (1 - t)}` })),
        { duration, delay: at, fill: "forwards" },
      )
      .finished.then(() => {
        // settle: drop the dash so a later resize/redraw isn't clipped
        path.style.strokeDasharray = "";
        path.style.strokeDashoffset = "";
      });
    end = Math.max(end, at + duration);
    if (second) return; // follows its side; doesn't move the pencil on
    sideStart = at;
    if (side === undefined) {
      start += Math.max(FRAME_MS, duration / 2); // the next stroke halfway through this one
    } else {
      start += Math.max(1, drawings - 1) * FRAME_MS; // along the line: on the last drawing
    }
  });
  return end;
}

/** Put an item down at once, finished. */
function settleItem(item: Item) {
  item.drawn = true;
  item.paths.forEach((p) => {
    p.style.strokeDasharray = "";
    p.style.strokeDashoffset = "";
  });
}

/** Draw a whole group now, every item at once. Returns how long it takes, in ms. */
function drawGroup(group: Group, hurry: number): number {
  return Math.max(0, ...group.items.map((item) => drawOn(item, hurry)));
}

async function start() {
  if (!root.classList.contains("hand")) return;

  let rough: Rough;
  try {
    rough = (await import("roughjs")).default;
  } catch {
    root.classList.remove("hand");
    return;
  }

  const items = [...document.querySelectorAll<HTMLElement>("[data-rough]")]
    .map((el) => makeItem(el, rough))
    .filter((i): i is Item => i !== null);

  // Group by section; anything outside one stands alone.
  const groups = new Map<Element, Group>();
  for (const item of items) {
    const el = item.el.closest(".sec") ?? item.el;
    const group: Group = groups.get(el) ?? { el, items: [], queued: false, since: 0 };
    group.items.push(item);
    groups.set(el, group);
  }

  for (const item of items) item.paths.forEach(blank);
  root.classList.add("hand-ready");

  // ---- one pencil ----
  const queue: Group[] = [];
  let freeAt = 0;
  let timer = 0;

  const next = () => {
    clearTimeout(timer);
    const now = performance.now();
    const go = (g: Group) => {
      queue.splice(queue.indexOf(g), 1);
      const hurry = 1 + queue.length * HURRY_PER_WAITING;
      freeAt = Math.max(freeAt, now + drawGroup(g, hurry) * HANDOFF);
    };
    queue.filter((g) => now - g.since >= MAX_WAIT_MS).forEach(go);
    if (queue.length && now >= freeAt) go(queue[0]);
    if (!queue.length) return;
    const due = Math.min(freeAt, ...queue.map((g) => g.since + MAX_WAIT_MS));
    timer = window.setTimeout(next, Math.max(0, due - now));
  };

  // Checked on scroll rather than with an IntersectionObserver: a jump
  // (an anchor link, a restored scroll position) can carry a section from
  // below the viewport to above it without it ever intersecting, and it
  // must never be left undrawn.
  const all = [...groups.values()];
  let ticking = false;
  const check = () => {
    ticking = false;
    const line = innerHeight * IN_VIEW;
    const arriving: [number, Group][] = [];
    for (const group of all) {
      if (group.queued) continue;
      const r = group.el.getBoundingClientRect();
      if (r.bottom < 0) {
        group.queued = true; // already passed: just be there
        group.items.forEach(settleItem);
      } else if (r.top < line) {
        arriving.push([r.top, group]);
      }
    }
    const now = performance.now();
    arriving
      .sort((a, b) => a[0] - b[0])
      .forEach(([, g]) => {
        g.queued = true;
        g.since = now;
        queue.push(g);
      });
    if (all.every((g) => g.queued)) {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    }
    next();
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(check);
    }
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll, { passive: true });
  check();
}

/** Shade the avatar in on load (it isn't hidden first: it's real content). */
function shadeAvatar() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const img = document.querySelector(".avatar__img--a");
  const hatch = document.querySelector<HTMLElement>(".avatar__hatch");
  if (img && hatch) shade(img, hatch, { delay: 2 * FRAME_MS, drawings: AVATAR_DRAWINGS });
}

/** Theme toggle: light ⇄ dark. Defaults to the system. */
function themeToggle() {
  const btn = document.querySelector<HTMLButtonElement>(".theme-toggle");
  const value = btn?.querySelector(".theme-toggle__value");
  if (!btn || !value) return;
  const sys = matchMedia("(prefers-color-scheme: dark)");
  const current = () => root.dataset.theme ?? (sys.matches ? "dark" : "light");
  const paint = () => {
    const dark = current() === "dark";
    value.textContent = dark ? "Dark" : "Light";
    btn.setAttribute("aria-pressed", String(dark));
    btn.setAttribute("aria-label", `Theme: ${dark ? "dark" : "light"}. Switch to ${dark ? "light" : "dark"}`);
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
      m.content = getComputedStyle(root).getPropertyValue("--paper").trim();
    });
  };
  btn.addEventListener("click", () => {
    const next = current() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("sheet-theme", next);
    } catch {}
    paint();
  });
  sys.addEventListener("change", paint);
  paint();
}

themeToggle();
shadeAvatar();
// After first paint, so the drawing layer never blocks content.
setTimeout(start, 0);
