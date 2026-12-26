// The logic of Regler.vue (concept K-13, built anew from the assignment). Three modes:
// einordnen: put an utterance on a stage and tick the features that show it,
// fassung: choose the version of a message that fits a stage,
// reihe: order utterances from the left pole to the right one.
import { bySeed, order } from "./Zufall.ts";
import { stufenName } from "./ReglerLeiste.ts";

export interface Item {
  /** einordnen: the utterance; fassung: the message; reihe: unused. */
  text?: string;
  situation?: string;
  /** einordnen: the stages that are right (1 to 5). */
  stufen?: number[];
  /** einordnen: the features offered. */
  merkmale?: string[];
  /** einordnen: the places in merkmale of the features the utterance shows. */
  zeigt?: number[];
  /** einordnen: features that may be ticked or left out, because one can argue either way. */
  auch?: number[] | undefined;
  /** fassung: the stage asked for. */
  ziel?: number;
  /** fassung: the versions, the fitting one first. */
  fassungen?: string[];
  /** reihe: the utterances from the left pole to the right one. */
  reihe?: string[];
  /** What to look at, shown after a wrong answer. */
  hinweis: string;
}

export interface Props {
  modus: "einordnen" | "fassung" | "reihe";
  links: string;
  rechts: string;
  tasks: readonly Item[];
}

export interface Task extends Item {
  modus: Props["modus"];
  /** The order in which versions or utterances are shown first. */
  mischung: number[];
}

export interface Answer {
  stufe?: number;
  merkmale?: number[];
  fassung?: number;
  reihe?: number[];
}

const sorted = (list: readonly number[]) => [...list].sort((a, b) => a - b);
const same = (a: readonly number[], b: readonly number[]) => a.length === b.length && a.every((v, i) => v === b[i]);

export function generate(seed: number, props: Props): Task {
  const item = bySeed(seed, props.tasks);
  const n = item.fassungen?.length ?? item.reihe?.length ?? 0;
  let mischung = order(seed, n);
  // an order to sort must not already be the right one
  if (props.modus === "reihe" && mischung.every((v, i) => v === i)) mischung = [...mischung.slice(1), 0];
  return { ...item, modus: props.modus, mischung };
}

export function check(task: Task, answer: Answer): boolean {
  if (task.modus === "fassung") return answer.fassung === 0;
  if (task.modus === "reihe")
    return same(
      answer.reihe ?? [],
      Array.from({ length: task.reihe?.length ?? 0 }, (_, i) => i),
    );
  return (
    (task.stufen ?? []).includes(answer.stufe ?? 0) &&
    same(sorted((answer.merkmale ?? []).filter((i) => !(task.auch ?? []).includes(i))), sorted(task.zeigt ?? []))
  );
}

export function solution(task: Task): Answer {
  if (task.modus === "fassung") return { fassung: 0 };
  if (task.modus === "reihe") return { reihe: Array.from({ length: task.reihe?.length ?? 0 }, (_, i) => i) };
  return { stufe: task.stufen?.[0] ?? 1, merkmale: [...(task.zeigt ?? [])] };
}

export function wrong(task: Task): Answer {
  if (task.modus === "fassung") return { fassung: 1 };
  if (task.modus === "reihe") return { reihe: [...(solution(task).reihe ?? [])].reverse() };
  const stufe = [1, 2, 3, 4, 5].find((n) => !(task.stufen ?? []).includes(n)) ?? 0;
  return { stufe, merkmale: [...(task.zeigt ?? [])] };
}

export function reason(task: Task, answer: Answer, _props: Props, _lang?: string): string | undefined {
  if (task.modus !== "einordnen") return task.hinweis;
  const chosen = answer.merkmale ?? [];
  const shows = task.zeigt ?? [];
  const parts: string[] = [];
  const extra = chosen.find((i) => !shows.includes(i) && !(task.auch ?? []).includes(i));
  if (extra !== undefined) parts.push(`„${task.merkmale?.[extra] ?? ""}“ kannst du an dieser Äußerung nicht zeigen.`);
  else if (shows.some((i) => !chosen.includes(i))) parts.push("Du hast noch nicht alle Merkmale gefunden.");
  if (!(task.stufen ?? []).includes(answer.stufe ?? 0))
    parts.push("Die Stufe passt noch nicht: Überlege, wie viele Merkmale in welche Richtung ziehen.");
  if (parts.length === 0) return undefined;
  return [...parts, task.hinweis].join(" ");
}

export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const poles = `„${props.links} – ${props.rechts}“`;
  if (task.modus === "fassung") {
    return {
      task: `${task.text ?? ""} Welche Fassung steht auf dem Regler ${poles} ${stufenName(task.ziel ?? 1, props.links, props.rechts)}?`,
      solution: task.fassungen?.[0] ?? "",
    };
  }
  if (task.modus === "reihe") {
    return {
      task: `Ordne von „${props.links}“ nach „${props.rechts}“: ${task.mischung.map((i) => `„${task.reihe?.[i] ?? ""}“`).join(", ")}`,
      solution: (task.reihe ?? []).map((s) => `„${s}“`).join(", "),
    };
  }
  const stages = (task.stufen ?? []).map((n) => stufenName(n, props.links, props.rechts)).join(" oder ");
  const features = (task.zeigt ?? []).map((i) => task.merkmale?.[i] ?? "").join("; ");
  return {
    task: `Wo steht „${task.text ?? ""}“ auf dem Regler ${poles}, und woran zeigst du das?`,
    solution: `${stages}. Merkmale: ${features || "keine der angebotenen"}.`,
  };
}

export const about = {
  task: {
    de: "Das Kind arbeitet mit einem Regler zwischen zwei Polen mit fünf Stufen: Es ordnet eine Äußerung ein und nennt Merkmale, wählt die passende Fassung zu einer Stufe oder ordnet Äußerungen, und drückt „Prüfen“.",
  },
  answer: { de: "Eine Stufe und Merkmale, eine Fassung oder eine Reihenfolge." },
  correct: {
    de: "Richtig, wenn Stufe und Merkmale, Fassung oder Reihenfolge passen. Manche Äußerungen dürfen auf zwei Stufen stehen.",
  },
  mistakes: [{ de: "Die Stufe ohne Merkmale geraten oder ein Merkmal angekreuzt, das nicht vorkommt." }],
};
