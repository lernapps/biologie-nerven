// The logic of the signal chain: how many links of the chain are shown, and which one is the next. No browser needed.

/** A link of the chain: the name in the box and a sentence that says what it does. */
export type Link = { label: string; text: string; detail?: string };

/** How many links to show at first, kept between 1 and the length of the chain. */
export function startCount(start: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(Math.max(Math.round(start), 1), total);
}

/** The count after "next link": one more, but never more than the chain has. */
export function nextCount(count: number, total: number): number {
  return Math.min(count + 1, total);
}

/** Whether the whole chain is shown. */
export function complete(count: number, total: number): boolean {
  return count >= total;
}

/** The chain as plain list items, for readers without the buttons: "1. Reiz: …". */
export function listing(links: Link[]): string[] {
  return links.map((link, index) => `${index + 1}. ${link.label}: ${link.text}`);
}

/** The links that are shown now. */
export function shown(links: Link[], count: number): Link[] {
  return links.slice(0, Math.max(0, count));
}
