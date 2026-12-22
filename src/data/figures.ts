// What the home page draws, apart from its prose (which lives in
// src/content/index/*.md): each section's constellation, drawn in pencil
// beside its text (see `.fig` in sheet.css and the "sketch" kind in
// scripts/pencil.ts).

/** A star, in the drawing's 340×200 units; a bright one gets a dashed ring. */
export type Star = { x: number; y: number; r: number; bright?: boolean };
/** A star's name, written beside it. */
export type Label = { x: number; y: number; t: string };
export type Chapter = {
  /** The caption: the constellation, and what it stands for here. */
  name: string;
  stars: Star[];
  /** The lines between the stars, as SVG polyline points; each is one pencil stroke. */
  links: string[];
  labels: Label[];
};

/** Keyed by the section's `order` (2–4; 1 is the bio, which has no figure). */
export const chapters: Record<number, Chapter> = {
  2: {
    name: "Lyra, the storyteller’s lyre",
    stars: [
      { x: 180, y: 54, r: 3, bright: true },
      { x: 150, y: 96, r: 2.2 },
      { x: 188, y: 108, r: 2 },
      { x: 208, y: 150, r: 2.4 },
      { x: 168, y: 150, r: 2 },
    ],
    links: ["180,54 150,96 168,150 208,150 188,108 150,96"],
    labels: [{ x: 196, y: 48, t: "Vega" }],
  },
  3: {
    name: "Draco, the sleepless dragon",
    stars: [
      { x: 44, y: 168, r: 2.4 },
      { x: 80, y: 150, r: 2 },
      { x: 96, y: 120, r: 2.6 },
      { x: 82, y: 92, r: 2 },
      { x: 116, y: 80, r: 2.4 },
      { x: 150, y: 92, r: 3, bright: true },
      { x: 186, y: 76, r: 2.2 },
      { x: 214, y: 88, r: 2 },
      { x: 248, y: 72, r: 2.6 },
      { x: 281, y: 60, r: 3, bright: true },
      { x: 298, y: 82, r: 2.2 },
      { x: 268, y: 94, r: 2.4 },
    ],
    links: [
      "44,168 80,150 96,120 82,92 116,80 150,92 186,76 214,88 268,94 248,72 281,60 298,82 268,94",
    ],
    labels: [
      { x: 150, y: 114, t: "Alpha" },
      { x: 281, y: 44, t: "Beta" },
    ],
  },
  4: {
    name: "Sagitta, the arrow",
    stars: [
      { x: 256, y: 64, r: 2.8, bright: true },
      { x: 204, y: 90, r: 2.2 },
      { x: 158, y: 110, r: 2.4 },
      { x: 126, y: 96, r: 2 },
      { x: 132, y: 134, r: 2 },
    ],
    links: ["256,64 204,90 158,110", "126,96 158,110 132,134"],
    labels: [{ x: 256, y: 46, t: "Gamma" }],
  },
};
