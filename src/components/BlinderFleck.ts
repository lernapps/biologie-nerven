// The logic of the blind spot test: where the dot sits on the line between the cross and the edge, from a slider value.

/** The frame of the picture in SVG units. */
export const frame = { width: 400, height: 120, crossX: 40, minDotX: 100, maxDotX: 370, y: 60 };

/** Reads the slider value (0 to 100) and returns it, held between 0 and 100; text that is no number gives 0. */
export function clampSlider(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, Math.round(value)));
}

/** Where the dot lies for a slider value: 0 is near the cross, 100 is at the right edge. */
export function dotX(value: number): number {
  const v = clampSlider(value);
  return frame.minDotX + ((frame.maxDotX - frame.minDotX) * v) / 100;
}

/** The distance between the cross and the dot, in SVG units. */
export function distance(value: number): number {
  return dotX(value) - frame.crossX;
}
