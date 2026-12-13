// The logic of the blood sugar curve: where a point of the day lies on the chart, and which hormone works when.

/** A point of the curve: hour of the day (0 to 24) and the blood sugar in mg/dl. */
export type Point = { hour: number; value: number };

/** A phase of the day: from, to (hours), and which hormone dominates: insulin lowers, glucagon raises. */
export type Phase = { id: string; label: string; from: number; to: number; hormone: "insulin" | "glukagon" | "keins" };

/** The frame of the chart in SVG units. */
export const frame = { left: 40, right: 380, top: 20, bottom: 180, hours: 24, min: 60, max: 160 };

/** Where an hour lies on the horizontal axis. */
export function x(hour: number): number {
  return frame.left + ((frame.right - frame.left) * hour) / frame.hours;
}

/** Where a blood sugar value lies on the vertical axis; a higher value is higher up. */
export function y(value: number): number {
  const clamped = Math.min(Math.max(value, frame.min), frame.max);
  return frame.bottom - ((frame.bottom - frame.top) * (clamped - frame.min)) / (frame.max - frame.min);
}

/** The path of the curve as an SVG path string: M for the first point, L for each next one. */
export function path(points: Point[]): string {
  return points
    .map((point, index) => `${index === 0 ? "M" : "L"}${x(point.hour).toFixed(1)} ${y(point.value).toFixed(1)}`)
    .join(" ");
}

/** The value of the curve at an hour, by a straight line between the two nearest points. */
export function valueAt(points: Point[], hour: number): number {
  if (points.length === 0) return 0;
  if (hour <= points[0]!.hour) return points[0]!.value;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]!;
    const b = points[i]!;
    if (hour <= b.hour) return a.value + ((b.value - a.value) * (hour - a.hour)) / (b.hour - a.hour);
  }
  return points[points.length - 1]!.value;
}

/** The phase that contains an hour, or undefined. */
export function phaseAt(phases: Phase[], hour: number): Phase | undefined {
  return phases.find((phase) => hour >= phase.from && hour < phase.to);
}

/** Fills {hormone} and {value} in a sentence; the decimal mark of a number is a comma. */
export function fill(template: string, values: { hormone?: string; value?: number }): string {
  return template
    .replace("{hormone}", values.hormone ?? "")
    .replace("{value}", values.value === undefined ? "" : String(Math.round(values.value)).replace(".", ","));
}
