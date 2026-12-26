// The logic of Wortnetz.vue (concept K-14, built anew from the assignment). Two modes:
// verbindungen: name the connection between a core word and each word around it,
// steckbrief: fill one field of a word's profile (ursache or wertung).
import { bySeed, order } from "./Zufall.ts";

export interface Kandidat {
  wort: string;
  /** The name of the connection, one of the props' arten. */
  art: string;
  /** Other names that are right too, e.g. a compound is also of the same word family. */
  auch?: string[] | undefined;
}

export interface Item {
  wort: string;
  /** A sentence with the word, for the test of a connection. */
  satz?: string;
  kandidaten?: Kandidat[];
  /** steckbrief: where the word comes from. */
  herkunft?: string;
  /** steckbrief: points in time, oldest first. */
  zeit?: { wann: string; was: string }[];
  /** steckbrief: words linked to this one as synonyms. */
  nachbarn?: string[];
  /** steckbrief: the right value of the field. */
  wert?: string;
  /** steckbrief: other values that are right too. */
  auchWert?: string[] | undefined;
  /** steckbrief: shown after a wrong answer. */
  hinweis?: string;
}

export interface Props {
  modus: "verbindungen" | "steckbrief";
  tasks: readonly Item[];
  /** verbindungen: the names of the connections. */
  arten?: readonly string[] | undefined;
  /** verbindungen: the test of each name, in the order of arten. */
  proben?: readonly string[] | undefined;
  /** steckbrief: the name of the field, Ursache or Wertung. */
  feld?: string | undefined;
  /** steckbrief: the values of the field. */
  werte?: readonly string[] | undefined;
}

export interface Task extends Item {
  modus: Props["modus"];
  /** The order in which the candidates are shown. */
  mischung: number[];
}

export interface Answer {
  /** The connection chosen for each candidate, in the order of the content. */
  arten?: string[];
  wert?: string;
}

export function generate(seed: number, props: Props): Task {
  const item = bySeed(seed, props.tasks);
  return { ...item, modus: props.modus, mischung: order(seed, item.kandidaten?.length ?? 0) };
}

const fits = (k: Kandidat, art: string | undefined) => art === k.art || (k.auch ?? []).includes(art ?? "");

export function check(task: Task, answer: Answer): boolean {
  if (task.modus === "steckbrief")
    return answer.wert === task.wert || (task.auchWert ?? []).includes(answer.wert ?? "");
  const list = task.kandidaten ?? [];
  return answer.arten?.length === list.length && list.every((k, i) => fits(k, answer.arten?.[i]));
}

export function solution(task: Task): Answer {
  if (task.modus === "steckbrief") return { wert: task.wert ?? "" };
  return { arten: (task.kandidaten ?? []).map((k) => k.art) };
}

export function wrong(task: Task): Answer {
  if (task.modus === "steckbrief") return { wert: `nicht ${task.wert ?? ""}` };
  return { arten: (task.kandidaten ?? []).map((k) => `nicht ${k.art}`) };
}

export function reason(task: Task, answer: Answer, props: Props, _lang?: string): string | undefined {
  if (task.modus === "steckbrief") return check(task, answer) ? undefined : task.hinweis;
  const list = task.kandidaten ?? [];
  const i = list.findIndex((k, n) => !fits(k, answer.arten?.[n]));
  const candidate = list[i];
  if (!candidate) return undefined;
  const chosen = answer.arten?.[i] ?? "";
  const test = props.proben?.[props.arten?.indexOf(chosen) ?? -1] ?? "";
  return `Schau auf „${candidate.wort}“: Du hast „${chosen}“ gewählt. ${test}`.trim();
}

export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  if (task.modus === "steckbrief") {
    return {
      task: `Steckbrief „${task.wort}“: ${[task.satz, task.herkunft].filter(Boolean).join(" ")} Fülle das Feld ${props.feld ?? ""} aus (${(props.werte ?? []).join(", ")}).`,
      solution: `${props.feld ?? ""}: ${task.wert ?? ""}`,
    };
  }
  const list = task.kandidaten ?? [];
  return {
    task: `Wortnetz zu „${task.wort}“ (${task.satz ?? ""}): Wie hängt jedes Wort damit zusammen? ${task.mischung.map((i) => list[i]?.wort ?? "").join(", ")}`,
    solution: list.map((k) => `${k.wort}: ${k.art}`).join("; "),
  };
}

export const about = {
  task: {
    de: "Das Kind arbeitet mit einem Wortnetz: Es benennt die Verbindung jedes Worts zum Kernwort oder füllt im Steckbrief ein Feld (Ursache oder Wertung), und drückt „Prüfen“.",
  },
  answer: { de: "Je Wort der Name der Verbindung, oder der Wert des Felds." },
  correct: { de: "Richtig, wenn alle Verbindungen oder der Wert passen." },
  mistakes: [{ de: "Die Probe der Verbindung nicht gemacht, oder Wertung und Sache verwechselt." }],
};
