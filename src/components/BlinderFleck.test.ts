import { expect, test } from "vite-plus/test";
import source from "./BlinderFleck.vue?raw";
import { clampSlider, distance, dotX, frame } from "./BlinderFleck.ts";

test("the slider value is held between 0 and 100, text that is no number gives 0", () => {
  expect(clampSlider(-5)).toBe(0);
  expect(clampSlider(150)).toBe(100);
  expect(clampSlider(42.4)).toBe(42);
  expect(clampSlider(Number.NaN)).toBe(0);
});

test("the dot moves from near the cross to the right edge", () => {
  expect(dotX(0)).toBe(frame.minDotX);
  expect(dotX(100)).toBe(frame.maxDotX);
  expect(dotX(50)).toBe((frame.minDotX + frame.maxDotX) / 2);
});

test("the distance to the cross grows with the slider", () => {
  expect(distance(0)).toBe(frame.minDotX - frame.crossX);
  expect(distance(80)).toBeGreaterThan(distance(20));
});

test("the component takes its colours from the page's variables and injects no html", () => {
  expect(source).toContain("var(--page-text)");
  expect(source).not.toMatch(/v-html|innerHTML|fetch\(/);
});
