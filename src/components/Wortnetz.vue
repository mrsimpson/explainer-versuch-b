<script setup lang="ts">
// Gemeinsames Konzept K-14 „Wortnetz“, nach den Angaben im Auftrag für diesen Explainer neu gebaut, mit den
// Steckbrieffeldern ursache und wertung. Die Logik steht in Wortnetz.ts.
import { computed, ref, useId } from "vue";
import { generate } from "./Wortnetz.ts";

const props = defineProps<{
  modus: "verbindungen" | "steckbrief";
  tasks: {
    wort: string;
    satz?: string;
    kandidaten?: { wort: string; art: string; auch?: string[] }[];
    herkunft?: string;
    zeit?: { wann: string; was: string }[];
    nachbarn?: string[];
    wert?: string;
    auchWert?: string[];
    hinweis?: string;
  }[];
  arten?: string[];
  proben?: string[];
  feld?: string;
  werte?: string[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [{ arten?: string[]; wert?: string } | undefined] }>();

const task = computed(() => generate(props.seed, props));
const chosen = ref<string[]>((task.value.kandidaten ?? []).map(() => ""));
const wert = ref<string>();
const id = useId();
const oben = computed(() => task.value.mischung.slice(0, Math.ceil(task.value.mischung.length / 2)));
const unten = computed(() => task.value.mischung.slice(oben.value.length));

function verbinde(index: number, event: Event): void {
  chosen.value[index] = (event.target as HTMLSelectElement).value;
  emit("answer", chosen.value.every(Boolean) ? { arten: [...chosen.value] } : undefined);
}
function setze(value: string): void {
  wert.value = value;
  emit("answer", { wert: value });
}
</script>

<template>
  <div class="wortnetz">
    <p v-if="task.satz" class="wortnetz-satz">{{ task.satz }}</p>
    <template v-if="modus === 'verbindungen'">
      <ul
        v-for="(reihe, r) in [oben, unten]"
        :key="r"
        class="wortnetz-reihe"
        :class="r === 0 ? 'oben' : 'unten'"
        :style="{ order: r === 0 ? 0 : 2 }"
      >
        <li v-for="i in reihe" :key="i">
          <label>
            <strong>{{ task.kandidaten?.[i]?.wort }}</strong>
            <select :value="chosen[i]" @change="verbinde(i, $event)">
              <option value="">Verbindung …</option>
              <option v-for="art in arten" :key="art" :value="art">{{ art }}</option>
            </select>
          </label>
        </li>
      </ul>
      <p class="wortnetz-kern" style="order: 1">{{ task.wort }}</p>
    </template>
    <template v-else>
      <p class="wortnetz-kern">{{ task.wort }}</p>
      <ul v-if="task.nachbarn?.length" class="wortnetz-reihe unten">
        <li v-for="n in task.nachbarn" :key="n">
          <span
            >Synonym: <strong>{{ n }}</strong></span
          >
        </li>
      </ul>
      <dl v-if="task.herkunft">
        <dt>Herkunft</dt>
        <dd>{{ task.herkunft }}</dd>
      </dl>
      <ol v-if="task.zeit?.length" class="wortnetz-zeit" aria-label="Zeitleiste">
        <li v-for="(z, i) in task.zeit" :key="i">
          <strong>{{ z.wann }}:</strong> {{ z.was }}
        </li>
      </ol>
      <fieldset>
        <legend>{{ feld }}</legend>
        <label v-for="w in werte" :key="w" class="wortnetz-wert">
          <input type="radio" :name="id" :checked="wert === w" @change="setze(w)" />
          <span>{{ w }}</span>
        </label>
      </fieldset>
    </template>
  </div>
</template>

<style scoped>
.wortnetz {
  display: flex;
  flex-direction: column;
}

.wortnetz-reihe {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr));
}

.wortnetz-reihe li {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 0;
}

.wortnetz-reihe li > * {
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  padding: 0.5rem;
  width: 100%;
  box-sizing: border-box;
  text-align: center;
  overflow-wrap: anywhere;
}

/* the line from each word to the core */
.wortnetz-reihe.oben li::after,
.wortnetz-reihe.unten li::before {
  content: "";
  height: 1rem;
  border-left: 2px solid var(--page-accent);
}

.wortnetz-reihe.oben li {
  justify-content: flex-end;
}

.wortnetz-reihe label {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

select {
  min-height: 44px;
  width: 100%;
  background: var(--page-background);
  color: var(--page-text);
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
}

.wortnetz-kern {
  align-self: center;
  border: 3px solid var(--page-accent);
  border-radius: 2rem;
  padding: 0.5rem 1.25rem;
  margin: 0;
  font-weight: bold;
  text-align: center;
  overflow-wrap: anywhere;
}

dt {
  font-weight: bold;
}

dd {
  margin: 0;
}

fieldset {
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  margin: 0.75rem 0 0;
  min-width: 0;
}

.wortnetz-wert {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  min-height: 44px;
}
</style>
