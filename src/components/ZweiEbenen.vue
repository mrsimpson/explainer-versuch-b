<script setup lang="ts">
// Eigene Komponente dieses Explainers: eine Äußerung, darunter Sachebene und Beziehungsebene. Die Logik steht in
// ZweiEbenen.ts. Sie ist nur die Eingabe der Aufgabe: „Prüfen“ und die Rückmeldung zeichnet der Explainer.
import { computed, reactive, useId } from "vue";
import { generate } from "./ZweiEbenen.ts";

const props = defineProps<{
  tasks: {
    situation: string;
    speaker: string;
    utterance: string;
    sache: string[];
    beziehung: string[];
    signal: string;
  }[];
  /** The heading of the factual level. */
  sacheTitle: string;
  /** The heading of the relationship level. */
  beziehungTitle: string;
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [{ sache: number; beziehung: number } | undefined] }>();

const task = computed(() => generate(props.seed, props));
const chosen = reactive<{ sache: number | undefined; beziehung: number | undefined }>({
  sache: undefined,
  beziehung: undefined,
});
const id = useId();

function choose(level: "sache" | "beziehung", index: number): void {
  chosen[level] = index;
  const { sache, beziehung } = chosen;
  emit("answer", sache === undefined || beziehung === undefined ? undefined : { sache, beziehung });
}
</script>

<template>
  <div class="zwei-ebenen">
    <p>{{ task.situation }}</p>
    <p>Was sagt die Äußerung zur Sache, was zur Beziehung? Wähle je Ebene einen Satz. „Ich“ ist, wer spricht.</p>
    <p class="zwei-ebenen-satz">
      <strong>{{ task.speaker }}:</strong> „{{ task.utterance }}“
    </p>
    <div class="zwei-ebenen-felder">
      <fieldset>
        <legend>{{ sacheTitle }}</legend>
        <label v-for="i in task.orderSache" :key="i">
          <input type="radio" :name="`${id}-sache`" :checked="chosen.sache === i" @change="choose('sache', i)" />
          <span>{{ task.sache[i] }}</span>
        </label>
      </fieldset>
      <fieldset>
        <legend>{{ beziehungTitle }}</legend>
        <label v-for="i in task.orderBeziehung" :key="i">
          <input
            type="radio"
            :name="`${id}-beziehung`"
            :checked="chosen.beziehung === i"
            @change="choose('beziehung', i)"
          />
          <span>{{ task.beziehung[i] }}</span>
        </label>
      </fieldset>
    </div>
  </div>
</template>

<style scoped>
.zwei-ebenen-satz {
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  padding: 0.75rem;
}

.zwei-ebenen-felder {
  display: grid;
  gap: 0.75rem;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
}

fieldset {
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  margin: 0;
  min-width: 0;
}

label {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  min-height: 44px;
}
</style>
