import { expect, test } from "vite-plus/test";
import source from "./Regelkreis.vue?raw";
import { listing, pick, type Scenario } from "./Regelkreis.ts";

const scenarios: Scenario[] = [
  {
    id: "kalt",
    label: "Zu kalt",
    steps: [
      { part: "Fühler", text: "misst 15 °C" },
      { part: "Heizung", text: "heizt" },
    ],
  },
  { id: "warm", label: "Zu warm", steps: [{ part: "Fühler", text: "misst 25 °C" }] },
];

test("a scenario is found by its id, an unknown id or none gives the first", () => {
  expect(pick(scenarios, "warm")?.id).toBe("warm");
  expect(pick(scenarios, "x")?.id).toBe("kalt");
  expect(pick(scenarios, null)?.id).toBe("kalt");
  expect(pick([], null)).toBeUndefined();
});

test("the listing numbers every step", () => {
  expect(listing(scenarios[0]!)).toEqual(["1. Fühler: misst 15 °C", "2. Heizung: heizt"]);
});

test("the component takes its colours from the page's variables and injects no html", () => {
  expect(source).toContain("var(--page-accent)");
  expect(source).not.toMatch(/v-html|innerHTML|fetch\(/);
});
