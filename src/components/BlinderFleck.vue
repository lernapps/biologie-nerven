<script setup lang="ts">
// The blind spot test: a cross on the left and a dot that the learner moves with a slider. The learner closes the left
// eye, looks at the cross with the right eye and finds the place where the dot disappears. Its logic is in
// BlinderFleck.ts. It is no exercise. Own work, CC BY-SA 4.0, Oliver Jägle.
import { computed, ref } from "vue";
import { clampSlider, dotX, frame } from "./BlinderFleck.ts";

defineProps<{
  /** The label of the slider. */
  label: string;
  /** The name of the picture for screen readers. */
  name: string;
}>();

const value = ref(50);
const x = computed(() => dotX(value.value));
function onInput(event: Event): void {
  value.value = clampSlider(Number((event.target as HTMLInputElement).value));
}
</script>

<template>
  <figure class="fleck">
    <svg :viewBox="`0 0 ${frame.width} ${frame.height}`" role="img" :aria-label="name" class="fleck-svg">
      <g class="fleck-kreuz">
        <line :x1="frame.crossX - 10" :y1="frame.y" :x2="frame.crossX + 10" :y2="frame.y" />
        <line :x1="frame.crossX" :y1="frame.y - 10" :x2="frame.crossX" :y2="frame.y + 10" />
      </g>
      <circle :cx="x" :cy="frame.y" r="8" class="fleck-punkt" />
    </svg>
    <label class="fleck-regler">
      <span>{{ label }}</span>
      <input type="range" min="0" max="100" step="1" :value="value" @input="onInput" />
    </label>
  </figure>
</template>

<style scoped>
.fleck {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.fleck-svg {
  width: 100%;
  height: auto;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
}
.fleck-kreuz line {
  stroke: var(--page-text);
  stroke-width: 3;
}
.fleck-punkt {
  fill: var(--page-text);
}
.fleck-regler {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  color: var(--page-text);
}
.fleck-regler input {
  width: 100%;
  min-height: 44px;
}
</style>
