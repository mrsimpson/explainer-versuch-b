// The logic of StilRegler.vue: a sentence built from Stil.ts goes onto the slider „Verbalstil – Nominalstil“, with
// the words that carry its two actions.
import { fassung, mischsatz, nominalsatz, verbalsatz, type Fassung } from "./Stil.ts";
import { order } from "./Zufall.ts";

export interface Props {
  /** Only to keep the shape of the other logic modules: the task needs nothing from the content. */
  start?: number;
}

export interface Task {
  satz: string;
  fassung: Fassung;
  stufen: number[];
  /** The words to choose from, in the order shown. */
  woerter: string[];
  tragend: string[];
}

export interface Answer {
  stufe: number;
  woerter: string[];
}

export function generate(seed: number, _props?: Props): Task {
  const f = fassung(seed * 7);
  const art = (seed - 1) % 4;
  const nomen = [f.plan.nomen, f.plan.folgeNomen];
  const erstes = f.plan.folgeVerbal.split(" ")[0] ?? "";
  // „einladen“ is separable: both parts carry the action
  const verben = [f.plan.verbform, f.plan.folgeVerb === "einladen" ? `${erstes} … ein` : erstes];
  const satz =
    art === 0 ? verbalsatz(f) : art === 1 ? nominalsatz(f) : art === 2 ? mischsatz(f, "verb") : mischsatz(f, "nomen");
  const tragend =
    art === 0
      ? verben
      : art === 1
        ? nomen
        : art === 2
          ? [verben[0] ?? "", nomen[1] ?? ""]
          : [nomen[0] ?? "", verben[1] ?? ""];
  // two words that carry no action
  const andere = [f.subjekt.nom.split(" ")[1] ?? "", f.plan.ding];
  const alle = [...tragend, ...andere];
  return {
    satz,
    fassung: f,
    stufen: art === 0 ? [1, 2] : art === 1 ? [4, 5] : [3],
    woerter: order(seed, alle.length).map((i) => alle[i] as string),
    tragend,
  };
}

const same = (a: readonly string[], b: readonly string[]) => a.length === b.length && b.every((v) => a.includes(v));

export function check(task: Task, answer: Answer): boolean {
  return task.stufen.includes(answer.stufe) && same(answer.woerter, task.tragend);
}

export function solution(task: Task): Answer {
  return { stufe: task.stufen[0] ?? 1, woerter: [...task.tragend] };
}

export function wrong(task: Task): Answer {
  const stufe = [1, 2, 3, 4, 5].find((n) => !task.stufen.includes(n)) ?? 1;
  return { stufe, woerter: [...task.tragend] };
}

export function reason(task: Task, answer: Answer, _props?: Props, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  const parts: string[] = [];
  if (!same(answer.woerter, task.tragend))
    parts.push("Frage bei jedem Wort: Sagt es, was passiert? Nur solche Wörter tragen die Handlung.");
  if (!task.stufen.includes(answer.stufe))
    parts.push("Zähle, wie viele Handlungen als Verb und wie viele als Nomen dastehen: Das bestimmt die Stufe.");
  return parts.join(" ");
}

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  return {
    task: `Wo steht der Satz „${task.satz}“ auf dem Regler „Verbalstil – Nominalstil“, und welche Wörter tragen die Handlungen?`,
    solution: `Stufe ${task.stufen.join(" oder ")} von 5. Die Handlungen tragen: ${task.tragend.join(", ")}.`,
  };
}

export const about = {
  task: {
    de: "Das Kind ordnet einen Satz auf dem Regler „Verbalstil – Nominalstil“ ein und kreuzt an, welche Wörter die Handlungen tragen.",
  },
  answer: { de: "Eine Stufe von 1 (Verbalstil) bis 5 (Nominalstil) und die Wörter." },
  correct: { de: "Verben: Stufe 1 oder 2, Nomen: 4 oder 5, gemischt: 3." },
  mistakes: [{ de: "Irgendein Nomen für die Handlung gehalten." }],
};
