// The logic of ZweiEbenen.vue: an utterance in a short situation and, for each of its two levels, three readings. In
// the content the first reading of a level is the one that fits; the page shows them in a mixed order.
import { bySeed, order } from "./Zufall.ts";

export interface Item {
  situation: string;
  speaker: string;
  utterance: string;
  /** Three readings of the factual level, the fitting one first. */
  sache: string[];
  /** Three readings of the relationship level, the fitting one first. */
  beziehung: string[];
  /** What carries the relationship level here: shown after a wrong answer. */
  signal: string;
}

export interface Props {
  tasks: readonly Item[];
}

export interface Task extends Item {
  /** The order in which the readings of each level are shown. */
  orderSache: number[];
  orderBeziehung: number[];
}

/** The reading chosen for each level, by its place in the content (0 fits). */
export interface Answer {
  sache: number;
  beziehung: number;
}

export function generate(seed: number, props: Props): Task {
  const item = bySeed(seed, props.tasks);
  return {
    ...item,
    orderSache: order(seed, item.sache.length),
    orderBeziehung: order(seed + 101, item.beziehung.length),
  };
}

export function check(_task: Task, answer: Answer): boolean {
  return answer.sache === 0 && answer.beziehung === 0;
}

export function solution(_task: Task): Answer {
  return { sache: 0, beziehung: 0 };
}

export function wrong(_task: Task): Answer {
  return { sache: 1, beziehung: 1 };
}

export function reason(task: Task, answer: Answer, _props: Props, _lang?: string): string | undefined {
  const parts: string[] = [];
  if (answer.sache !== 0)
    parts.push(
      "Sachebene: Was sagt der Satz über die Sache? Nimm nur, was passiert ist oder worum es geht, ohne Gefühle und ohne Vermutungen.",
    );
  if (answer.beziehung !== 0)
    parts.push(
      `Beziehungsebene: Achte auf das Signal. ${task.signal} Was sagt das darüber, wie die beiden zueinander stehen?`,
    );
  return parts.length > 0 ? parts.join(" ") : undefined;
}

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  return {
    task: `${task.situation} ${task.speaker} sagt: „${task.utterance}“ Was ist die Sachebene, was die Beziehungsebene?`,
    solution: `Sachebene: ${task.sache[0]} Beziehungsebene: ${task.beziehung[0]}`,
  };
}

export const about = {
  task: {
    de: "Zu einer Äußerung in einer kurzen Situation wählt das Kind je eine Deutung für die Sachebene und für die Beziehungsebene und drückt „Prüfen“.",
  },
  answer: { de: "Je Ebene eine von drei Deutungen." },
  correct: { de: "Richtig, wenn beide Deutungen passen." },
  mistakes: [{ de: "Eine Vermutung oder Nebensache für die Sache gehalten, oder die Beziehung falsch gelesen." }],
};
