import { expect, test } from "vite-plus/test";
import source from "./SignalKette.vue?raw";
import { complete, listing, nextCount, shown, startCount, type Link } from "./SignalKette.ts";

const links: Link[] = [
  { label: "Reiz", text: "Der Ball fliegt." },
  { label: "Auge", text: "Nimmt das Licht auf." },
  { label: "Muskel", text: "Zieht sich zusammen." },
];

test("the start count stays between one link and the whole chain", () => {
  expect(startCount(0, 3)).toBe(1);
  expect(startCount(2, 3)).toBe(2);
  expect(startCount(9, 3)).toBe(3);
  expect(startCount(1, 0)).toBe(0);
});

test("next link adds one and stops at the end of the chain", () => {
  expect(nextCount(1, 3)).toBe(2);
  expect(nextCount(3, 3)).toBe(3);
  expect(complete(2, 3)).toBe(false);
  expect(complete(3, 3)).toBe(true);
});

test("only the links up to the count are shown, in order", () => {
  expect(shown(links, 2).map((link) => link.label)).toEqual(["Reiz", "Auge"]);
  expect(shown(links, 0)).toEqual([]);
});

test("the listing numbers every link", () => {
  expect(listing(links)[1]).toBe("2. Auge: Nimmt das Licht auf.");
});

test("the component uses only the page's variables for surfaces and text, and has no network or html injection", () => {
  expect(source).toContain("var(--page-surface)");
  expect(source).not.toMatch(/v-html|innerHTML|fetch\(|#fff/);
});
