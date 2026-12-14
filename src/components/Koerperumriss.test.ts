import { expect, test } from "vite-plus/test";
import { parts, type Part } from "./KoerperumrissZeichnung.ts";

const ids = (list: Part[]): string[] =>
  list.flatMap((part) => [...(part.a["id"] ? [part.a["id"]] : []), ...ids(part.c ?? [])]);

/** The group of a layer. */
const group = (layer: string): Part | undefined => parts.find((part) => part.a["id"] === `ebene-${layer}`);

test("the drawing has the outline and each layer as a group with content, in the order from below", () => {
  const layers = ["umriss", "skelett", "muskeln", "verdauung", "atmung", "kreislauf", "nerven", "hormone"];
  for (const layer of layers) expect(group(layer)?.c?.length ?? 0).toBeGreaterThan(0);
  const order = parts.flatMap((part) => (part.a["id"]?.startsWith("ebene-") ? [part.a["id"].slice(6)] : []));
  expect(order).toEqual(layers);
});

test("the nerves and the hormone glands have their own colours and their own pattern", () => {
  const nerves = JSON.stringify(group("nerven"));
  expect(nerves).toContain("#3d4a5c");
  expect(nerves).toContain("url(#ge-ne-blaetter)");
  expect(nerves).toContain('"t":"circle"');
  const glands = JSON.stringify(group("hormone"));
  expect(glands).toContain("#6b5a00");
  expect(glands).toContain("url(#ge-ho-tropfen)");
});

test("the lungs and the heart have their own pattern, not only their own colour", () => {
  expect(JSON.stringify(group("atmung"))).toContain("url(#ge-at-blaeschen)");
  expect(JSON.stringify(group("kreislauf"))).toContain("url(#ge-kr-gitter)");
});

test("the drawing has no text, script or link to the outside", () => {
  const json = JSON.stringify(parts);
  expect(json).not.toMatch(/"t":"(text|script|image|use|a)"/);
  expect(json).not.toMatch(/https?:/);
});

test("every pattern a layer uses is defined", () => {
  const all = ids(parts);
  const used = [...JSON.stringify(parts).matchAll(/url\(#([a-z0-9-]+)\)/g)].map((m) => m[1]);
  for (const id of used) expect(all).toContain(id);
});
