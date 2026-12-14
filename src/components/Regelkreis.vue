<script setup lang="ts">
// A control loop shown as a list of steps for a chosen disturbance: the thermostat of a room and the blood sugar.
// The learner picks a scenario (too cold, too warm, blood sugar too high, too low) and reads how the loop brings the
// value back. Its logic is in Regelkreis.ts. It is no exercise. Own work, CC BY-SA 4.0, Oliver Jägle.
import { computed, ref } from "vue";
import { pick, type Scenario } from "./Regelkreis.ts";

const props = defineProps<{
  /** The scenarios the learner can pick. */
  scenarios: Scenario[];
  /** The name of the display for screen readers. */
  name: string;
}>();

const chosen = ref<string | null>(props.scenarios[0]?.id ?? null);
const scenario = computed(() => pick(props.scenarios, chosen.value));
</script>

<template>
  <figure class="regelkreis" :aria-label="name">
    <div class="regelkreis-knoepfe">
      <button
        v-for="s in scenarios"
        :key="s.id"
        type="button"
        :aria-pressed="scenario?.id === s.id"
        :class="{ aktiv: scenario?.id === s.id }"
        @click="chosen = s.id"
      >
        {{ s.label }}
      </button>
    </div>
    <ol v-if="scenario" class="regelkreis-liste">
      <li v-for="(step, index) in scenario.steps" :key="index">
        <strong>{{ step.part }}</strong>
        <span>{{ step.text }}</span>
      </li>
    </ol>
  </figure>
</template>

<style scoped>
.regelkreis {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.regelkreis-knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.regelkreis-knoepfe button {
  min-height: 44px;
  padding: 0.25rem 0.75rem;
  border: 1px solid var(--page-accent);
  border-radius: 0.5rem;
  background: transparent;
  color: var(--page-accent);
  font: inherit;
  cursor: pointer;
}
.regelkreis-knoepfe button.aktiv {
  background: var(--page-accent);
  color: var(--page-on-accent);
}
.regelkreis-liste {
  margin: 0;
  padding-left: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  color: var(--page-text);
}
.regelkreis-liste li {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
}
</style>
