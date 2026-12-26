<script setup lang="ts">
// Umformen zwischen Verbalstil und Nominalstil; Sätze und Baupläne in Stil.ts, Logik in StilUmbau.ts.
import { computed, ref, useId } from "vue";
import { generate } from "./StilUmbau.ts";

const props = defineProps<{ schwer: boolean; seed: number; checked: boolean }>();
const emit = defineEmits<{ answer: [{ satz: string } | undefined]; reset: [] }>();

const task = computed(() => generate(props.seed, props));
const gewaehlt = ref<string>();
const gelegt = ref<number[]>([]);
const id = useId();

function waehle(satz: string): void {
  gewaehlt.value = satz;
  emit("answer", { satz });
}
function lege(i: number): void {
  gelegt.value = [...gelegt.value, i];
  melde();
}
function zurueck(): void {
  gelegt.value = [];
  emit("answer", undefined);
  emit("reset");
}
function melde(): void {
  const satz = gelegt.value.map((i) => task.value.karten[i]).join(" ");
  emit("answer", gelegt.value.length >= 4 ? { satz } : undefined);
}
</script>

<template>
  <div class="stil-umbau">
    <p>
      Forme in den <strong>{{ task.ziel === "nominal" ? "Nominalstil" : "Verbalstil" }}</strong> um:
    </p>
    <p class="stil-satz">{{ task.vorlage }}</p>
    <fieldset v-if="!schwer">
      <legend>Welche Umformung stimmt?</legend>
      <label v-for="o in task.optionen" :key="o.satz">
        <input type="radio" :name="id" :checked="gewaehlt === o.satz" @change="waehle(o.satz)" />
        <span>{{ o.satz }}</span>
      </label>
    </fieldset>
    <div v-else>
      <p>Tippe vier Karten in der richtigen Reihenfolge an. Beginne mit dem Wort für Zeit oder Grund.</p>
      <p class="stil-satz" aria-live="polite">
        {{ gelegt.map((i) => task.karten[i]).join(" ") || "Noch keine Karte gelegt." }}
      </p>
      <div class="stil-karten">
        <button
          v-for="(karte, i) in task.karten"
          :key="i"
          type="button"
          :disabled="gelegt.includes(i) || gelegt.length >= 4"
          @click="lege(i)"
        >
          {{ karte }}
        </button>
      </div>
      <p>
        <button type="button" class="stil-neu" :disabled="gelegt.length === 0" @click="zurueck">Zurücksetzen</button>
      </p>
    </div>
  </div>
</template>

<style scoped>
.stil-satz {
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  padding: 0.75rem;
  min-height: 1.5rem;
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

.stil-karten {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

button {
  min-height: 44px;
  padding: 0.25rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
}

button:disabled {
  opacity: 0.4;
}
</style>
