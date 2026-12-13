<script setup lang="ts">
// A schematic blood sugar curve over one day. The learner taps a phase (a meal, sport, the night) and sees where it
// lies on the curve and which hormone works then: insulin lowers the blood sugar, glucagon raises it. The values are an
// invented example, not a measurement. Its logic is in Blutzuckerkurve.ts. It is no exercise.
// Own work, CC BY-SA 4.0, Oliver Jägle.
import { computed, ref } from "vue";
import { fill, frame, path, valueAt, x, y, type Phase, type Point } from "./Blutzuckerkurve.ts";

const props = defineProps<{
  /** The points of the curve. */
  points: Point[];
  /** The phases of the day the learner can tap. */
  phases: Phase[];
  /** The name of the chart for screen readers. */
  name: string;
  /** The label of the horizontal axis. */
  hoursLabel: string;
  /** The label of the vertical axis. */
  valueLabel: string;
  /** The text for each hormone: insulin, glucagon, none. */
  hormoneTexts: { insulin: string; glukagon: string; keins: string };
  /** The sentence about the chosen phase with {label}, {hormone} and {value} (the blood sugar at the end). */
  sentence: string;
  /** The sentence before the learner chose a phase. */
  start: string;
}>();

const chosen = ref<string | null>(null);
const phase = computed(() => props.phases.find((p) => p.id === chosen.value));
const message = computed(() => {
  const p = phase.value;
  if (!p) return props.start;
  const value = valueAt(props.points, p.to);
  return fill(props.sentence.replace("{label}", p.label), { hormone: props.hormoneTexts[p.hormone], value });
});
const hourTicks = [0, 6, 12, 18, 24];
const valueTicks = [60, 80, 100, 120, 140, 160];
</script>

<template>
  <figure class="kurve">
    <svg :viewBox="`0 0 400 220`" role="img" :aria-label="name" class="kurve-svg">
      <rect
        v-if="phase"
        :x="x(phase.from)"
        :y="frame.top"
        :width="x(phase.to) - x(phase.from)"
        :height="frame.bottom - frame.top"
        class="kurve-band"
      />
      <g class="kurve-achse">
        <line :x1="frame.left" :y1="frame.bottom" :x2="frame.right" :y2="frame.bottom" />
        <line :x1="frame.left" :y1="frame.top" :x2="frame.left" :y2="frame.bottom" />
        <g v-for="t in hourTicks" :key="`h${t}`">
          <line :x1="x(t)" :y1="frame.bottom" :x2="x(t)" :y2="frame.bottom + 4" />
          <text :x="x(t)" :y="frame.bottom + 16" text-anchor="middle">{{ t }}</text>
        </g>
        <g v-for="t in valueTicks" :key="`v${t}`">
          <line :x1="frame.left - 4" :y1="y(t)" :x2="frame.left" :y2="y(t)" />
          <text :x="frame.left - 6" :y="y(t) + 3" text-anchor="end">{{ t }}</text>
        </g>
        <text :x="(frame.left + frame.right) / 2" :y="frame.bottom + 32" text-anchor="middle">{{ hoursLabel }}</text>
        <text x="8" y="12">{{ valueLabel }}</text>
      </g>
      <path :d="path(points)" class="kurve-linie" />
    </svg>
    <div class="kurve-knoepfe">
      <button
        v-for="p in phases"
        :key="p.id"
        type="button"
        :aria-pressed="chosen === p.id"
        :class="{ aktiv: chosen === p.id }"
        @click="chosen = chosen === p.id ? null : p.id"
      >
        {{ p.label }}
      </button>
    </div>
    <p class="kurve-satz" aria-live="polite">{{ message }}</p>
  </figure>
</template>

<style scoped>
.kurve {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  --kurve-farbe: #0b6a8a;
  --kurve-band: #fde68a;
}
@media (prefers-color-scheme: dark) {
  .kurve {
    --kurve-farbe: #7dd3fc;
    --kurve-band: #5b4a05;
  }
}
.kurve-svg {
  width: 100%;
  height: auto;
}
.kurve-achse line {
  stroke: var(--page-muted);
  stroke-width: 1;
}
.kurve-achse text {
  fill: var(--page-text);
  font-size: 10px;
}
.kurve-linie {
  fill: none;
  stroke: var(--kurve-farbe);
  stroke-width: 3;
  stroke-linejoin: round;
}
.kurve-band {
  fill: var(--kurve-band);
  opacity: 0.8;
}
.kurve-knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.kurve-knoepfe button {
  min-height: 44px;
  padding: 0.25rem 0.75rem;
  border: 1px solid var(--page-accent);
  border-radius: 0.5rem;
  background: transparent;
  color: var(--page-accent);
  font: inherit;
  cursor: pointer;
}
.kurve-knoepfe button.aktiv {
  background: var(--page-accent);
  color: var(--page-on-accent);
}
.kurve-satz {
  margin: 0;
  color: var(--page-text);
}
</style>
