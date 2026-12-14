// The logic of the control loop display: which scenario is chosen, and the list of its steps.

/** A step of a scenario: the name of the part of the loop and what it does. */
export type Step = { part: string; text: string };

/** A scenario: a disturbance of the loop and the steps that bring the value back. */
export type Scenario = { id: string; label: string; steps: Step[] };

/** The scenario with an id, or the first one when the id is unknown or none is chosen. */
export function pick(scenarios: Scenario[], id: string | null): Scenario | undefined {
  return scenarios.find((scenario) => scenario.id === id) ?? scenarios[0];
}

/** The steps of a scenario as numbered plain lines, for readers without the buttons. */
export function listing(scenario: Scenario): string[] {
  return scenario.steps.map((step, index) => `${index + 1}. ${step.part}: ${step.text}`);
}
