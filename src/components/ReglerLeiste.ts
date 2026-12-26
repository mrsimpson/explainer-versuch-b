// The names of the five stages of ReglerLeiste.vue between the two poles.

export const STUFEN = [1, 2, 3, 4, 5] as const;

/** What a stage is called, from the left pole (1) to the right pole (5). */
export function stufenName(stufe: number, links: string, rechts: string): string {
  if (stufe === 1) return `ganz bei „${links}“`;
  if (stufe === 2) return `eher bei „${links}“`;
  if (stufe === 3) return "dazwischen";
  if (stufe === 4) return `eher bei „${rechts}“`;
  return `ganz bei „${rechts}“`;
}
