import { expect, test } from "vite-plus/test";
import source from "./Reaktionstest.vue?raw";
import { fill, meanMs, parseCm, reactionMs, seconds } from "./Reaktionstest.ts";

test("the reaction time follows t = sqrt(2 s / g)", () => {
  expect(reactionMs(11)).toBeCloseTo(150, 0);
  expect(reactionMs(20)).toBeCloseTo(202, 0);
  expect(reactionMs(31)).toBeCloseTo(251, 0);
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
  expect(meanMs([11, 31])).toBeCloseTo((reactionMs(11) + reactionMs(31)) / 2, 6);
});

test("seconds are written with two decimals and a comma, like the table of the page", () => {
  expect(seconds(reactionMs(10))).toBe("0,14");
  expect(seconds(reactionMs(15))).toBe("0,17");
  expect(seconds(reactionMs(20))).toBe("0,20");
  expect(seconds(reactionMs(25))).toBe("0,23");
  expect(seconds(reactionMs(30))).toBe("0,25");
});

test("the placeholders are filled and the decimal mark is a comma", () => {
  expect(fill("{cm} cm: {s} s, {n}, {list}", { cm: 18.5, ms: 194, n: 3, list: "a" })).toBe("18,5 cm: 0,19 s, 3, a");
});

test("the component takes colours from the page's variables and injects no html", () => {
  expect(source).toContain("var(--page-surface)");
  expect(source).not.toMatch(/v-html|innerHTML|fetch\(/);
});
