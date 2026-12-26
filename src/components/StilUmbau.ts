// The logic of StilUmbau.vue: a sentence in one style and its transformation into the other one, either one of four
// sentences or, in hard tasks, sentence cards in the right order. Sentences and patterns: Stil.ts.
import { erklaerung, falsche, fassung, karten, nominalsatz, verbalsatz, type Fassung, type Fehler } from "./Stil.ts";
import { order } from "./Zufall.ts";

export interface Props {
  schwer: boolean;
}

export interface Option {
  satz: string;
  fehler?: Fehler;
}

export interface Task {
  ziel: "nominal" | "verbal";
  schwer: boolean;
  fassung: Fassung;
  vorlage: string;
  loesung: string;
  optionen: Option[];
  /** schwer: the cards in the order shown; the fitting ones are their own loesung. */
  karten: string[];
}

export interface Answer {
  satz: string;
}

export function generate(seed: number, props: Props): Task {
  const f = fassung(seed);
  // the direction changes with the number; every sixth round of tasks starts with the other one
  const ziel = (seed + Math.floor((seed - 1) / 10)) % 2 === 1 ? "nominal" : "verbal";
  const loesung = ziel === "nominal" ? nominalsatz(f) : verbalsatz(f);
  const alle: Option[] = [{ satz: loesung }, ...falsche(f, ziel)];
  const k = karten(f, ziel);
  const satzkarten = [...k.richtig, ...k.falsch];
  return {
    ziel,
    schwer: props.schwer,
    fassung: f,
    vorlage: ziel === "nominal" ? verbalsatz(f) : nominalsatz(f),
    loesung,
    optionen: order(seed, alle.length).map((i) => alle[i] as Option),
    karten: order(seed + 17, satzkarten.length).map((i) => satzkarten[i] as string),
  };
}

export function check(task: Task, answer: Answer): boolean {
  return answer.satz === task.loesung;
}

export function solution(task: Task): Answer {
  return { satz: task.loesung };
}

export function wrong(task: Task): Answer {
  return { satz: task.optionen.find((o) => o.fehler === "kasus")?.satz ?? "" };
}

const HINWEIS: Record<Fehler, string> = {
  kasus: "In deinem Satz steht ein Wort im falschen Fall.",
  verhaeltnis: "Dein Satz verschiebt den Sinn: Zeit oder Grund sind nicht mehr dieselben.",
  inhalt: "Dein Satz sagt etwas anderes als der Ausgangssatz.",
};

export function reason(task: Task, answer: Answer, _props: Props, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  const fehler = task.optionen.find((o) => o.satz === answer.satz)?.fehler;
  const erst = fehler ? HINWEIS[fehler] : "Prüfe Reihenfolge, Fall und die Wörter für Zeit oder Grund.";
  return `${erst} ${erklaerung(task.fassung, task.ziel)}`;
}

const stil = (ziel: Task["ziel"]) => (ziel === "nominal" ? "Nominalstil" : "Verbalstil");

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  const vorrat = task.schwer
    ? `Setze aus diesen Karten den Satz: ${task.karten.map((k) => `„${k}“`).join(", ")}`
    : `Wähle: ${task.optionen.map((o) => `„${o.satz}“`).join(" / ")}`;
  return { task: `Forme in den ${stil(task.ziel)} um: „${task.vorlage}“ ${vorrat}`, solution: task.loesung };
}

export const about = {
  task: {
    de: "Das Kind formt einen Satz vom Verbalstil in den Nominalstil oder umgekehrt um: Es wählt eine von vier Umformungen oder setzt Satzkarten in die richtige Reihenfolge, und drückt „Prüfen“.",
  },
  answer: { de: "Der umgeformte Satz." },
  correct: { de: "Richtig, wenn Sinn, Zeit- oder Grundverhältnis und Fälle stimmen." },
  mistakes: [
    { de: "Der Fall passt nicht: Im Nominalstil steht das Subjekt im Genitiv." },
    { de: "Zeit oder Grund verschoben, etwa „vor“ statt „nach“." },
  ],
};
