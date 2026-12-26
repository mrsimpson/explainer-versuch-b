<script setup lang="ts">
// Ein erzeugter Satz auf dem Regler „Verbalstil – Nominalstil“; Logik in StilRegler.ts.
import { computed, ref } from "vue";
import ReglerLeiste from "./ReglerLeiste.vue";
import { generate } from "./StilRegler.ts";

const props = defineProps<{ seed: number; checked: boolean }>();
const emit = defineEmits<{ answer: [{ stufe: number; woerter: string[] } | undefined] }>();

const task = computed(() => generate(props.seed));
const stufe = ref(0);
const woerter = ref<string[]>([]);

function melde(): void {
  emit("answer", stufe.value === 0 ? undefined : { stufe: stufe.value, woerter: [...woerter.value] });
}
function waehle(n: number): void {
  stufe.value = n;
  melde();
}
function wort(w: string): void {
  woerter.value = woerter.value.includes(w) ? woerter.value.filter((x) => x !== w) : [...woerter.value, w];
  melde();
}
</script>

<template>
  <div class="stil-regler">
    <p class="stil-satz">{{ task.satz }}</p>
    <fieldset>
      <legend>Welche Wörter tragen die Handlungen?</legend>
      <label v-for="w in task.woerter" :key="w">
        <input type="checkbox" :checked="woerter.includes(w)" @change="wort(w)" />
        <span>{{ w }}</span>
      </label>
    </fieldset>
    <ReglerLeiste links="Verbalstil" rechts="Nominalstil" :stufe="stufe" @waehlen="waehle" />
  </div>
</template>

<style scoped>
.stil-satz {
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
</style>
