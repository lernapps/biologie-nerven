import { expect, test } from "vite-plus/test";
import source from "./Reaktionstest.vue?raw";
import { fill, meanMs, parseCm, reactionMs } from "./Reaktionstest.ts";

test("the reaction time follows t = sqrt(2 s / g)", () => {
  expect(reactionMs(11)).toBe(150);
  expect(reactionMs(20)).toBe(202);
  expect(reactionMs(31)).toBe(251);
  expect(reactionMs(0)).toBe(0);
  expect(reactionMs(Number.NaN)).toBe(0);
});

test("a longer fall means a longer reaction time", () => {
  expect(reactionMs(30)).toBeGreaterThan(reactionMs(10));
});

test("a typed value may use a comma or a point and must lie between 1 and 60 cm", () => {
  expect(parseCm("18,5")).toBe(18.5);
  expect(parseCm(" 18.5 ")).toBe(18.5);
  expect(parseCm("")).toBeUndefined();
  expect(parseCm("zwanzig")).toBeUndefined();
  expect(parseCm("0")).toBeUndefined();
  expect(parseCm("80")).toBeUndefined();
});

test("the mean is taken of the times, not of the distances", () => {
  expect(meanMs([])).toBe(0);
  expect(meanMs([11, 31])).toBe(Math.round((reactionMs(11) + reactionMs(31)) / 2));
});

test("the placeholders are filled and the decimal mark is a comma", () => {
  expect(fill("{cm} cm: {ms} ms, {n}", { cm: 18.5, ms: 194, n: 3 })).toBe("18,5 cm: 194 ms, 3");
});

test("the component takes colours from the page's variables and injects no html", () => {
  expect(source).toContain("var(--page-surface)");
  expect(source).not.toMatch(/v-html|innerHTML|fetch\(/);
});
