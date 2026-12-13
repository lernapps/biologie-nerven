<script setup lang="ts">
// The chain from the stimulus to the reaction as boxes with dashed arrows. It grows link by link when the learner taps
// "next link", and a link may open a magnifier with more about it. A second path (the hormones) can be shown
// below the first. The drawing is own work, CC BY-SA 4.0, Oliver Jägle. It is no exercise and has no check.
import { computed, ref } from "vue";
import { complete, nextCount, shown, startCount, type Link } from "./SignalKette.ts";

const props = defineProps<{
  /** The links of the chain from the stimulus to the reaction. */
  links: Link[];
  /** How many links are shown at the start. */
  start: number;
  /** The label of the button that shows the next link. */
  nextLabel: string;
  /** The label of the button that opens the magnifier of a link, with {link} for its name. */
  lupeLabel: string;
  /** The label of the button that closes the magnifier. */
  lupeClose: string;
  /** The name of the box of a link that is not shown yet. */
  hidden: string;
  /** The name of the chain for screen readers. */
  name: string;
  /** The second path, for example the hormones; optional. */
  second?: { name: string; links: Link[] };
}>();

const count = ref(startCount(props.start, props.links.length));
const open = ref<number[]>([]);
const visible = computed(() => shown(props.links, count.value));
const done = computed(() => complete(count.value, props.links.length));

function more(): void {
  count.value = nextCount(count.value, props.links.length);
}
function toggle(index: number): void {
  open.value = open.value.includes(index) ? open.value.filter((i) => i !== index) : [...open.value, index];
}
</script>

<template>
  <figure class="signal-kette" :aria-label="name">
    <ol class="signal-liste">
      <li v-for="(link, index) in visible" :key="index" class="signal-glied">
        <div class="signal-box">
          <strong>{{ link.label }}</strong>
          <span>{{ link.text }}</span>
          <button
            v-if="link.detail"
            type="button"
            class="signal-lupe"
            :aria-expanded="open.includes(index)"
            @click="toggle(index)"
          >
            {{ open.includes(index) ? lupeClose : lupeLabel.replace("{link}", link.label) }}
          </button>
          <p v-if="link.detail && open.includes(index)" class="signal-detail">{{ link.detail }}</p>
        </div>
        <svg v-if="index < links.length - 1" class="signal-pfeil" viewBox="0 0 24 40" aria-hidden="true">
          <line x1="12" y1="2" x2="12" y2="28" class="signal-strich" />
          <polygon points="5,26 19,26 12,38" class="signal-spitze" />
        </svg>
      </li>
      <li v-if="!done" class="signal-glied signal-leer" aria-hidden="true">
        <div class="signal-box signal-box-leer">{{ hidden }}</div>
      </li>
    </ol>
    <button v-if="!done" type="button" class="signal-weiter" @click="more">{{ nextLabel }}</button>
    <div v-if="second" class="signal-zweiter">
      <p class="signal-zweiter-name">{{ second.name }}</p>
      <ol class="signal-liste">
        <li v-for="(link, index) in second.links" :key="index" class="signal-glied">
          <div class="signal-box signal-box-hormon">
            <strong>{{ link.label }}</strong>
            <span>{{ link.text }}</span>
          </div>
          <svg v-if="index < second.links.length - 1" class="signal-pfeil" viewBox="0 0 24 40" aria-hidden="true">
            <line x1="12" y1="2" x2="12" y2="28" class="signal-strich-hormon" />
            <polygon points="5,26 19,26 12,38" class="signal-spitze-hormon" />
          </svg>
        </li>
      </ol>
    </div>
  </figure>
</template>

<style scoped>
.signal-kette {
  --signal-nerv: #3d4a5c;
  --signal-hormon: #6b5a00;
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.75rem;
}
@media (prefers-color-scheme: dark) {
  .signal-kette {
    --signal-nerv: #b4c0d4;
    --signal-hormon: #e6d56e;
  }
}
.signal-liste {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.signal-glied {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 24rem;
}
.signal-box {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  width: 100%;
  box-sizing: border-box;
  padding: 0.5rem 0.75rem;
  border: 2px solid var(--signal-nerv);
  border-radius: 0.5rem;
  background: var(--page-surface);
  color: var(--page-text);
}
.signal-box-hormon {
  border-color: var(--signal-hormon);
  border-style: dashed;
}
.signal-box-leer {
  border-style: dotted;
  color: var(--page-muted);
  text-align: center;
}
.signal-pfeil {
  width: 1.5rem;
  height: 2.5rem;
}
.signal-strich {
  stroke: var(--signal-nerv);
  stroke-width: 3;
  stroke-dasharray: 5 4;
}
.signal-spitze {
  fill: var(--signal-nerv);
}
.signal-strich-hormon {
  stroke: var(--signal-hormon);
  stroke-width: 3;
  stroke-dasharray: 9 4 2 4;
}
.signal-spitze-hormon {
  fill: var(--signal-hormon);
}
.signal-weiter,
.signal-lupe {
  align-self: flex-start;
  min-height: 44px;
  padding: 0.25rem 0.75rem;
  border: 1px solid var(--page-accent);
  border-radius: 0.5rem;
  background: var(--page-accent);
  color: var(--page-on-accent);
  font: inherit;
  cursor: pointer;
}
.signal-lupe {
  background: transparent;
  color: var(--page-accent);
}
.signal-weiter {
  align-self: center;
}
.signal-detail {
  margin: 0;
  color: var(--page-text);
}
.signal-zweiter-name {
  margin: 0.5rem 0;
  text-align: center;
  font-weight: 600;
  color: var(--page-text);
}
</style>
