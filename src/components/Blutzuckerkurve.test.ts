import { expect, test } from "vite-plus/test";
import source from "./Blutzuckerkurve.vue?raw";
import { fill, frame, path, phaseAt, valueAt, x, y, type Phase, type Point } from "./Blutzuckerkurve.ts";

const points: Point[] = [
  { hour: 0, value: 85 },
  { hour: 8, value: 125 },
  { hour: 12, value: 90 },
  { hour: 24, value: 85 },
];
const phases: Phase[] = [
  { id: "fruehstueck", label: "Frühstück", from: 7.5, to: 10.5, hormone: "insulin" },
  { id: "sport", label: "Sport", from: 16, to: 17, hormone: "glukagon" },
];

test("hours run to the right and a higher value is higher up", () => {
  expect(x(0)).toBe(frame.left);
  expect(x(24)).toBe(frame.right);
  expect(y(frame.min)).toBe(frame.bottom);
  expect(y(frame.max)).toBe(frame.top);
  expect(y(125)).toBeLessThan(y(85));
});

test("values outside the chart are held at its edge", () => {
  expect(y(10)).toBe(frame.bottom);
  expect(y(500)).toBe(frame.top);
});

test("the path has one point per measurement and starts with M", () => {
  const d = path(points);
  expect(d.startsWith("M")).toBe(true);
  expect(d.match(/[ML]/g)?.length).toBe(points.length);
});

test("the value between two points lies on the straight line, before the first and after the last it is held", () => {
  expect(valueAt(points, 4)).toBe(105);
  expect(valueAt(points, -1)).toBe(85);
  expect(valueAt(points, 30)).toBe(85);
  expect(valueAt([], 3)).toBe(0);
});

test("a phase is found by its hours, the end hour no longer belongs to it", () => {
  expect(phaseAt(phases, 8)?.id).toBe("fruehstueck");
  expect(phaseAt(phases, 10.5)).toBeUndefined();
  expect(phaseAt(phases, 3)).toBeUndefined();
});

test("the sentence is filled with the hormone and a rounded value", () => {
  expect(fill("{hormone}: {value}", { hormone: "Insulin", value: 104.6 })).toBe("Insulin: 105");
});

test("the component takes its colours from the page's variables and injects no html", () => {
  expect(source).toContain("var(--page-text)");
  expect(source).not.toMatch(/v-html|innerHTML|fetch\(/);
});
