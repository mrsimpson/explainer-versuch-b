// The logic of WirkRegler.vue: a neutral statement, built up with none to three means of influence, goes onto the
// slider „informieren – beeinflussen“. Each means has a weight; the weights set the stage.
import { pick, random, shuffle } from "./Zufall.ts";

export type Mittel =
  | "Schlagwort"
  | "beschönigendes Wort"
  | "suggestive Frage"
  | "Verallgemeinerung"
  | "rhetorische Frage";

export const MITTEL: Mittel[] = [
  "Schlagwort",
  "beschönigendes Wort",
  "suggestive Frage",
  "Verallgemeinerung",
  "rhetorische Frage",
];

const GEWICHT: Record<Mittel, number> = {
  Schlagwort: 1,
  "beschönigendes Wort": 1,
  "suggestive Frage": 2,
  Verallgemeinerung: 1,
  "rhetorische Frage": 1,
};

/** The question that exposes each means. */
export const ENTLARVT: Record<Mittel, string> = {
  Schlagwort: "Wird hier ein Grund genannt, oder klingt es nur gut?",
  "beschönigendes Wort": "Wie hieße dieselbe Sache ohne Verpackung?",
  "suggestive Frage": "Kannst du auch anders antworten, ohne schlecht dazustehen?",
  Verallgemeinerung: "Gilt das wirklich für alle, und wer hat sie gefragt?",
  "rhetorische Frage": "Wird eine Antwort erwartet, oder steht sie schon fest?",
};

export interface Thema {
  neutral: string;
  beschoenigt: string;
  alle: string;
  schlagwort: string;
  suggestiv: string;
  rhetorisch: string;
}

export const THEMEN: Thema[] = [
  {
    neutral: "Ab Montag kostet das Mittagessen 40 Cent mehr.",
    beschoenigt: "Ab Montag wird der Essenspreis um 40 Cent angepasst.",
    alle: "Alle sehen das ein:",
    schlagwort: "Für die Zukunft unserer Schule!",
    suggestiv: "Du willst doch auch nicht, dass die Mensa schließt?",
    rhetorisch: "Wer will denn mittags hungern?",
  },
  {
    neutral: "Der Jugendtreff schließt im Sommer.",
    beschoenigt: "Der Jugendtreff geht im Sommer in eine kreative Pause.",
    alle: "Jeder weiß doch:",
    schlagwort: "Endlich Ordnung im Viertel!",
    suggestiv: "Du bist doch sicher auch für ruhige Abende, oder?",
    rhetorisch: "Wer braucht schon Lärm vor dem Fenster?",
  },
  {
    neutral: "Die Linie 7 fährt ab März nur noch einmal in der Stunde.",
    beschoenigt: "Der Takt der Linie 7 wird ab März verschlankt.",
    alle: "Wirklich alle sind sich einig:",
    schlagwort: "Das ist Fortschritt!",
    suggestiv: "Sie wollen doch auch nicht, dass Ihr Geld verschwendet wird?",
    rhetorisch: "Wer fährt denn heute noch Bus?",
  },
  {
    neutral: "Die Firma entlässt 30 Beschäftigte.",
    beschoenigt: "Die Firma setzt 30 Beschäftigte frei.",
    alle: "Alle Fachleute sind begeistert:",
    schlagwort: "Ein Schritt in die Zukunft!",
    suggestiv: "Sie wollen doch auch, dass die Firma überlebt?",
    rhetorisch: "Was wäre denn die Alternative?",
  },
  {
    neutral: "Die Sonnenbrille für Goldfische kostet 12 Euro.",
    beschoenigt: "Die Sonnenbrille für Goldfische ist eine kleine Investition von 12 Euro.",
    alle: "Alle guten Tierfreunde wissen:",
    schlagwort: "Freiheit für die Augen!",
    suggestiv: "Wollen Sie wirklich, dass Ihre Goldfische weiter ohne Sonnenbrille leben?",
    rhetorisch: "Wer kann da noch Nein sagen?",
  },
  {
    neutral: "In der 9b gibt es ab jetzt jeden Tag Hausaufgaben.",
    beschoenigt: "In der 9b gibt es ab jetzt jeden Tag eine Lernchance.",
    alle: "Jeder vernünftige Mensch weiß:",
    schlagwort: "Leistung statt Chaos!",
    suggestiv: "Du willst doch auch gute Noten, oder?",
    rhetorisch: "Wer will schon dumm bleiben?",
  },
];

export interface Teil {
  text: string;
  mittel?: Mittel;
}

export interface Task {
  teile: Teil[];
  mittel: Mittel[];
  stufen: number[];
}

export interface Props {
  /** Only to keep the shape of the other logic modules. */
  start?: number;
}

export interface Answer {
  stufe: number;
  mittel: Mittel[];
}

const isQuestion = (m: Mittel) => m === "suggestive Frage" || m === "rhetorische Frage";

export function generate(seed: number, _props?: Props): Task {
  const next = random(seed * 31 + 5);
  const thema = THEMEN[(((seed - 1) % THEMEN.length) + THEMEN.length) % THEMEN.length] as Thema;
  // most tasks carry one or two means, some none, some three
  const anzahl = pick(next, [0, 1, 1, 2, 2, 3]);
  const gewaehlt: Mittel[] = [];
  for (const m of shuffle(next, MITTEL)) {
    if (gewaehlt.length === anzahl) break;
    if (!(isQuestion(m) && gewaehlt.some(isQuestion))) gewaehlt.push(m);
  }
  const hat = (m: Mittel) => gewaehlt.includes(m);
  const teile: Teil[] = [];
  if (hat("Verallgemeinerung")) teile.push({ text: thema.alle, mittel: "Verallgemeinerung" });
  teile.push(
    hat("beschönigendes Wort") ? { text: thema.beschoenigt, mittel: "beschönigendes Wort" } : { text: thema.neutral },
  );
  if (hat("Schlagwort")) teile.push({ text: thema.schlagwort, mittel: "Schlagwort" });
  if (hat("suggestive Frage")) teile.push({ text: thema.suggestiv, mittel: "suggestive Frage" });
  if (hat("rhetorische Frage")) teile.push({ text: thema.rhetorisch, mittel: "rhetorische Frage" });
  const summe = gewaehlt.reduce((s, m) => s + GEWICHT[m], 0);
  const stufen = summe === 0 ? [1] : summe === 1 ? [2, 3] : summe === 2 ? [3, 4] : [4, 5];
  return { teile, mittel: MITTEL.filter(hat), stufen };
}

/** A suggestive question is also a rhetorical one in the wider sense, so either name counts for a question. */
function passt(task: Task, answer: readonly Mittel[]): boolean {
  const norm = (list: readonly Mittel[]) =>
    [...new Set(list.map((m) => (isQuestion(m) ? "Frage" : m)))].sort().join("|");
  return answer.filter(isQuestion).length <= 1 && norm(task.mittel) === norm(answer);
}

export function check(task: Task, answer: Answer): boolean {
  return task.stufen.includes(answer.stufe) && passt(task, answer.mittel);
}

export function solution(task: Task): Answer {
  return { stufe: task.stufen[0] ?? 1, mittel: [...task.mittel] };
}

export function wrong(task: Task): Answer {
  const stufe = [1, 2, 3, 4, 5].find((n) => !task.stufen.includes(n)) ?? 1;
  return { stufe, mittel: [...task.mittel] };
}

export function reason(task: Task, answer: Answer, _props?: Props, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  const parts: string[] = [];
  const has = (list: readonly Mittel[], m: Mittel) => list.some((x) => x === m || (isQuestion(x) && isQuestion(m)));
  for (const m of task.mittel) if (!has(answer.mittel, m)) parts.push(`Übersehen: Prüfe mit „${ENTLARVT[m]}“`);
  for (const m of answer.mittel)
    if (!has(task.mittel, m)) parts.push(`„${m}“ kannst du hier nicht zeigen. Suche die Stelle im Satz.`);
  if (!task.stufen.includes(answer.stufe))
    parts.push(
      "Die Stufe passt nicht: Je mehr Mittel, desto weiter rechts. Eine suggestive Frage zählt besonders viel.",
    );
  return parts.join(" ");
}

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  return {
    task: `Wo steht „${task.teile.map((t) => t.text).join(" ")}“ auf dem Regler „informieren – beeinflussen“, und welche Mittel stecken darin?`,
    solution: `Stufe ${task.stufen.join(" oder ")} von 5. Mittel: ${task.mittel.join(", ") || "keine"}.`,
  };
}

export const about = {
  task: {
    de: "Das Kind ordnet eine Äußerung auf dem Regler „informieren – beeinflussen“ ein und kreuzt die Mittel der Beeinflussung an.",
  },
  answer: { de: "Eine Stufe von 1 bis 5 und die Mittel." },
  correct: { de: "Die Mittel müssen stimmen; die Stufe folgt aus ihrer Zahl und ihrem Gewicht." },
  mistakes: [{ de: "Ein Mittel übersehen oder eine sachliche Aussage für Beeinflussung gehalten." }],
};
