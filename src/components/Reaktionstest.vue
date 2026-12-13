<script setup lang="ts">
// The calculator of the ruler test: the learner types how many centimetres the ruler fell, the component says the
// reaction time and keeps a short series with its mean. Its logic is in Reaktionstest.ts. It is no exercise.
// Own work, CC BY-SA 4.0, Oliver Jägle.
import { computed, ref } from "vue";
import { fill, meanMs, parseCm, reactionMs } from "./Reaktionstest.ts";

const props = defineProps<{
  /** The label of the field. */
  label: string;
  /** The label of the button that adds the value to the series. */
  add: string;
  /** The label of the button that clears the series. */
  clear: string;
  /** The text for a typed value, with {cm} and {s} (seconds). */
  result: string;
  /** The text for a value that is no number from 1 to 60. */
  invalid: string;
  /** The text of the mean, with {n} values and {s} (seconds). */
  mean: string;
  /** The text for an empty series. */
  empty: string;
  /** The text that lists the values of the series, with {list}. */
  values: string;
}>();

const text = ref("");
const series = ref<number[]>([]);
const cm = computed(() => parseCm(text.value));
const message = computed(() => {
  if (text.value.trim() === "") return props.empty;
  if (cm.value === undefined) return props.invalid;
  return fill(props.result, { cm: cm.value, ms: reactionMs(cm.value) });
});
const meanText = computed(() =>
  series.value.length === 0 ? "" : fill(props.mean, { n: series.value.length, ms: meanMs(series.value) }),
);
const listText = computed(() =>
  series.value.length === 0
    ? ""
    : fill(props.values, { list: series.value.map((cm) => fill("{cm}", { cm })).join("; ") }),
);

function addValue(): void {
  if (cm.value === undefined) return;
  series.value = [...series.value, cm.value];
  text.value = "";
}
</script>

<template>
  <div class="reaktionstest">
    <label class="reaktionstest-feld">
      <span>{{ label }}</span>
      <input v-model="text" type="text" inputmode="decimal" autocomplete="off" />
    </label>
    <p class="reaktionstest-ergebnis" aria-live="polite">{{ message }}</p>
    <div class="reaktionstest-knoepfe">
      <button type="button" :disabled="cm === undefined" @click="addValue">{{ add }}</button>
      <button type="button" :disabled="series.length === 0" @click="series = []">{{ clear }}</button>
    </div>
    <p v-if="listText" class="reaktionstest-mittel">{{ listText }}</p>
    <p v-if="meanText" class="reaktionstest-mittel" aria-live="polite">{{ meanText }}</p>
  </div>
</template>

<style scoped>
.reaktionstest {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.reaktionstest-feld {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  color: var(--page-text);
}
.reaktionstest-feld input {
  min-height: 44px;
  width: 6rem;
  padding: 0 0.5rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
}
.reaktionstest-knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.reaktionstest-knoepfe button {
  min-height: 44px;
  padding: 0.25rem 0.75rem;
  border: 1px solid var(--page-accent);
  border-radius: 0.5rem;
  background: var(--page-accent);
  color: var(--page-on-accent);
  font: inherit;
  cursor: pointer;
}
.reaktionstest-knoepfe button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.reaktionstest-ergebnis,
.reaktionstest-mittel {
  margin: 0;
  color: var(--page-text);
}
</style>
