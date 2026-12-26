<script setup lang="ts">
// Gemeinsames Konzept K-13 „Regler zwischen zwei Polen“, für diesen Explainer nach den Angaben im Auftrag neu gebaut:
// die Leiste mit zwei Polen und fünf Stufen. Sie zeigt und wählt nur; geprüft wird in der Aufgabe, die sie nutzt.
import { computed, useId } from "vue";
import { STUFEN, stufenName } from "./ReglerLeiste.ts";

const props = defineProps<{
  links: string;
  rechts: string;
  /** The stage chosen or, with fest, shown; 0: none yet. */
  stufe: number;
  /** Only show the stage, as a target. */
  fest?: boolean;
}>();
const emit = defineEmits<{ waehlen: [number] }>();
const id = useId();
const name = computed(() =>
  props.stufe === 0 ? "noch nicht gewählt" : stufenName(props.stufe, props.links, props.rechts),
);
</script>

<template>
  <fieldset class="regler">
    <legend>Regler „{{ links }} – {{ rechts }}“</legend>
    <div class="regler-pole" aria-hidden="true">
      <span>{{ links }}</span>
      <span>{{ rechts }}</span>
    </div>
    <p class="regler-hilfe">Ganz links: nur „{{ links }}“. Mitte: beides gemischt. Ganz rechts: nur „{{ rechts }}“.</p>
    <div class="regler-leiste">
      <label v-for="n in STUFEN" :key="n" :class="{ 'regler-gewaehlt': stufe === n }">
        <input
          type="radio"
          :name="id"
          :checked="stufe === n"
          :disabled="fest"
          :aria-label="stufenName(n, links, rechts)"
          @change="emit('waehlen', n)"
        />
      </label>
    </div>
    <p class="regler-wahl" aria-live="polite">{{ fest ? "Gesucht:" : "Deine Stufe:" }} {{ name }}</p>
  </fieldset>
</template>

<style scoped>
.regler {
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  margin: 0.75rem 0;
  min-width: 0;
}

.regler-pole {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-weight: bold;
}

.regler-pole span:last-child {
  text-align: right;
}

.regler-leiste {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  border-top: 3px solid var(--page-accent);
  margin-top: 0.25rem;
}

.regler-leiste label {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 44px;
  border: 1px solid transparent;
  border-radius: 0.5rem;
}

.regler-gewaehlt {
  border-color: var(--page-accent) !important;
  background: var(--page-surface);
}

.regler-leiste input {
  width: 1.5rem;
  height: 1.5rem;
}

.regler-hilfe {
  margin: 0.25rem 0 0;
  color: var(--page-muted);
  font-size: 0.875rem;
}

.regler-wahl {
  margin: 0.25rem 0 0;
  color: var(--page-muted);
}
</style>
