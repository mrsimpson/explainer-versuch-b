<script setup lang="ts">
// Eine erzeugte Äußerung auf dem Regler „informieren – beeinflussen“; Logik in WirkRegler.ts. Nach „Prüfen“ sind die
// beeinflussenden Stellen unterstrichen, ohne dass ihr Name dasteht.
import { computed, ref } from "vue";
import ReglerLeiste from "./ReglerLeiste.vue";
import { generate, MITTEL } from "./WirkRegler.ts";

const props = defineProps<{ seed: number; checked: boolean }>();
type Name = "Schlagwort" | "beschönigendes Wort" | "suggestive Frage" | "Verallgemeinerung" | "rhetorische Frage";
const emit = defineEmits<{ answer: [{ stufe: number; mittel: Name[] } | undefined] }>();

const task = computed(() => generate(props.seed));
const stufe = ref(0);
const mittel = ref<Name[]>([]);

function melde(): void {
  emit("answer", stufe.value === 0 ? undefined : { stufe: stufe.value, mittel: [...mittel.value] });
}
function waehle(n: number): void {
  stufe.value = n;
  melde();
}
function kreuze(m: Name): void {
  mittel.value = mittel.value.includes(m) ? mittel.value.filter((x) => x !== m) : [...mittel.value, m];
  melde();
}
</script>

<template>
  <div class="wirk-regler">
    <p class="wirk-satz">
      <template v-for="(teil, i) in task.teile" :key="i">
        <span :class="{ 'wirk-markiert': checked && teil.mittel }">{{ teil.text }}</span
        >{{ " " }}
      </template>
    </p>
    <p v-if="checked" class="wirk-hinweis">
      {{ task.mittel.length ? "Unterstrichen: Stellen, die beeinflussen." : "Hier ist nichts unterstrichen." }}
    </p>
    <fieldset>
      <legend>Welche Mittel zeigst du daran?</legend>
      <label v-for="m in MITTEL" :key="m">
        <input type="checkbox" :checked="mittel.includes(m)" @change="kreuze(m)" />
        <span>{{ m }}</span>
      </label>
    </fieldset>
    <ReglerLeiste links="informieren" rechts="beeinflussen" :stufe="stufe" @waehlen="waehle" />
  </div>
</template>

<style scoped>
.wirk-satz {
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  padding: 0.75rem;
}

.wirk-markiert {
  text-decoration: underline wavy var(--page-accent);
}

.wirk-hinweis {
  color: var(--page-muted);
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
