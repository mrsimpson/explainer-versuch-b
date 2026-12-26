// Shared helpers of the components: a seeded random generator and a seeded shuffle. Pure functions, so that a task
// number always gives the same task on the server, in the browser and in the build's tests.

/** A small seeded random generator (mulberry32). */
export function random(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** One entry of a list that is not empty. */
export function pick<T>(next: () => number, list: readonly T[]): T {
  const item = list[Math.floor(next() * list.length)];
  if (item === undefined) throw new Error("pick: the list is empty");
  return item;
}

/** The entry of a list for the task number `seed`: the numbers go through the list, so that each comes up. */
export function bySeed<T>(seed: number, list: readonly T[]): T {
  const item = list[(((seed - 1) % list.length) + list.length) % list.length];
  if (item === undefined) throw new Error("bySeed: the list is empty");
  return item;
}

/** A copy of the list in a mixed order. */
export function shuffle<T>(next: () => number, list: readonly T[]): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
  }
  return copy;
}

/** 0 … n-1 in a mixed order. */
export function order(seed: number, n: number): number[] {
  return shuffle(
    random(seed * 7919 + n),
    Array.from({ length: n }, (_, i) => i),
  );
}
