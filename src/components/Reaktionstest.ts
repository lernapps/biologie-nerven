// The logic of the reaction test with the falling ruler: from the distance the ruler fell to the reaction time.

/** The acceleration of a falling body in m/s². */
export const g = 9.81;

/** The reaction time in milliseconds for a ruler that fell `cm` centimetres: t = sqrt(2 s / g). */
export function reactionMs(cm: number): number {
  if (!Number.isFinite(cm) || cm <= 0) return 0;
  return Math.round(Math.sqrt((2 * (cm / 100)) / g) * 1000);
}

/** Reads a number the learner typed, with a comma or a point; `undefined` if it is none or outside 1 to 60. */
export function parseCm(text: string): number | undefined {
  const value = Number(text.trim().replace(",", "."));
  if (!Number.isFinite(value) || value < 1 || value > 60) return undefined;
  return value;
}

/** The mean of the reaction times of a series, in milliseconds, rounded; 0 for an empty series. */
export function meanMs(series: number[]): number {
  if (series.length === 0) return 0;
  return Math.round(series.reduce((sum, cm) => sum + reactionMs(cm), 0) / series.length);
}

/** Fills the placeholders {cm}, {ms} and {n} of a text. */
export function fill(template: string, values: { cm?: number; ms?: number; n?: number }): string {
  return template
    .replace("{cm}", values.cm === undefined ? "" : String(values.cm).replace(".", ","))
    .replace("{ms}", values.ms === undefined ? "" : String(values.ms))
    .replace("{n}", values.n === undefined ? "" : String(values.n));
}
