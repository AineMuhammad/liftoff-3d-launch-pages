import { describe, expect, it } from "vitest";
import { DOT_FONT_PATTERN } from "@/content/schema";
import { ADVANCE, GLYPHS, GLYPH_COLUMNS, GLYPH_ROWS, layoutLine, lineWidth } from "./dot-font";

describe("dot font", () => {
  it("defines every glyph as a 5×7 grid of # and .", () => {
    for (const [char, rows] of Object.entries(GLYPHS)) {
      expect(rows, char).toHaveLength(GLYPH_ROWS);
      for (const row of rows) expect(row, char).toMatch(new RegExp(`^[#.]{${GLYPH_COLUMNS}}$`));
    }
  });

  it("covers every character the content schema allows", () => {
    for (const char of "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 :!-") {
      expect(GLYPHS[char], char).toBeDefined();
      expect(char).toMatch(/^[A-Z0-9 :!-]$/);
    }
    expect("IGNITE 2027").not.toMatch(DOT_FONT_PATTERN);
    expect("IGNITE 27").toMatch(DOT_FONT_PATTERN);
  });

  it("gives each digit a distinct shape", () => {
    const shapes = new Set("0123456789".split("").map((d) => GLYPHS[d]!.join("")));
    expect(shapes.size).toBe(10);
  });
});

describe("layoutLine", () => {
  it("emits one cell per grid position", () => {
    expect(layoutLine("AB")).toHaveLength(2 * GLYPH_COLUMNS * GLYPH_ROWS);
  });

  it("centres the line on the origin", () => {
    const xs = layoutLine("HELLO").map((dot) => dot.x);
    expect(Math.min(...xs) + Math.max(...xs)).toBeCloseTo(0);
    const ys = layoutLine("HELLO").map((dot) => dot.y);
    expect(Math.min(...ys) + Math.max(...ys)).toBeCloseTo(0);
  });

  it("lights exactly the glyph's dots", () => {
    expect(layoutLine("-").filter((dot) => dot.lit)).toHaveLength(5);
    expect(layoutLine(" ").some((dot) => dot.lit)).toBe(false);
  });

  it("is case-insensitive and falls back to blank for unknown characters", () => {
    expect(layoutLine("a")).toEqual(layoutLine("A"));
    expect(layoutLine("?").some((dot) => dot.lit)).toBe(false);
  });

  it("measures width without the trailing gap", () => {
    expect(lineWidth("")).toBe(0);
    expect(lineWidth("A")).toBe(GLYPH_COLUMNS);
    expect(lineWidth("AB")).toBe(ADVANCE + GLYPH_COLUMNS);
  });
});
