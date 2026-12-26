<script setup lang="ts">
// Gemeinsames Konzept K-13 „Regler zwischen zwei Polen“, nach den Angaben im Auftrag für diesen Explainer neu gebaut.
// Die Logik steht in Regler.ts. „Prüfen“ und die Rückmeldung zeichnet der Explainer.
import { computed, ref, useId } from "vue";
import ReglerLeiste from "./ReglerLeiste.vue";
import { generate } from "./Regler.ts";

const props = defineProps<{
  modus: "einordnen" | "fassung" | "reihe";
  links: string;
  rechts: string;
  tasks: {
    text?: string;
    situation?: string;
    stufen?: number[];
    merkmale?: string[];
    zeigt?: number[];
    auch?: number[];
    ziel?: number;
    fassungen?: string[];
    reihe?: string[];
    hinweis: string;
  }[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{
  answer: [{ stufe?: number; merkmale?: number[]; fassung?: number; reihe?: number[] } | undefined];
}>();

const task = computed(() => generate(props.seed, props));
const id = useId();
const stufe = ref<number>();
const merkmale = ref<number[]>([]);
const fassung = ref<number>();
const reihe = ref<number[]>([...task.value.mischung]);
const moved = ref("");

function einordnen(): void {
  emit("answer", stufe.value === undefined ? undefined : { stufe: stufe.value, merkmale: [...merkmale.value] });
}
function waehleStufe(n: number): void {
  stufe.value = n;
  einordnen();
}
function merkmal(i: number): void {
  merkmale.value = merkmale.value.includes(i) ? merkmale.value.filter((v) => v !== i) : [...merkmale.value, i];
  einordnen();
}
function waehleFassung(i: number): void {
  fassung.value = i;
  emit("answer", { fassung: i });
}
function schiebe(position: number, step: number): void {
  const next = [...reihe.value];
  const other = position + step;
  const a = next[position];
  const b = next[other];
  if (a === undefined || b === undefined) return;
  next[position] = b;
  next[other] = a;
  reihe.value = next;
  moved.value = `„${task.value.reihe?.[a] ?? ""}“ steht jetzt an Stelle ${other + 1}.`;
  emit("answer", { reihe: next });
}
</script>

<template>
  <div class="regler-aufgabe">
    <p v-if="task.situation">{{ task.situation }}</p>
    <template v-if="modus === 'einordnen'">
      <p class="regler-satz">„{{ task.text }}“</p>
      <ReglerLeiste :links="links" :rechts="rechts" :stufe="stufe ?? 0" @waehlen="waehleStufe" />
      <fieldset>
        <legend>Welche Merkmale zeigst du an der Äußerung?</legend>
        <label v-for="(m, i) in task.merkmale" :key="i">
          <input type="checkbox" :checked="merkmale.includes(i)" @change="merkmal(i)" />
          <span>{{ m }}</span>
        </label>
      </fieldset>
    </template>
    <template v-else-if="modus === 'fassung'">
      <p class="regler-satz">{{ task.text }}</p>
      <ReglerLeiste :links="links" :rechts="rechts" :stufe="task.ziel ?? 0" fest />
      <fieldset>
        <legend>Welche Fassung steht auf dieser Stufe?</legend>
        <label v-for="i in task.mischung" :key="i">
          <input type="radio" :name="id" :checked="fassung === i" @change="waehleFassung(i)" />
          <span>{{ task.fassungen?.[i] }}</span>
        </label>
      </fieldset>
    </template>
    <template v-else>
      <p>Ordne die Äußerungen. Ganz oben steht „{{ links }}“, ganz unten „{{ rechts }}“.</p>
      <ol class="regler-reihe">
        <li v-for="(i, position) in reihe" :key="i">
          <span>{{ task.reihe?.[i] }}</span>
          <span class="regler-knoepfe">
            <button
              type="button"
              :disabled="position === 0"
              :aria-label="`Nach oben: ${task.reihe?.[i]}`"
              @click="schiebe(position, -1)"
            >
              ↑
            </button>
            <button
              type="button"
              :disabled="position === reihe.length - 1"
              :aria-label="`Nach unten: ${task.reihe?.[i]}`"
              @click="schiebe(position, 1)"
            >
              ↓
            </button>
          </span>
        </li>
      </ol>
      <p class="regler-still" aria-live="polite">{{ moved }}</p>
    </template>
  </div>
</template>

<style scoped>
.regler-satz {
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  padding: 0.75rem;
}

fieldset {
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  min-width: 0;
  margin: 0;
}

label {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  min-height: 44px;
}

.regler-reihe {
  padding-left: 1.5rem;
}

.regler-reihe li {
  margin-bottom: 0.5rem;
}

.regler-reihe li > span:first-child {
  display: block;
}

.regler-knoepfe {
  display: flex;
  gap: 0.5rem;
}

.regler-knoepfe button {
  min-width: 44px;
  min-height: 44px;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  color: var(--page-text);
}

.regler-knoepfe button:disabled {
  opacity: 0.4;
}

.regler-still {
  color: var(--page-muted);
  min-height: 1.5rem;
}
</style>
