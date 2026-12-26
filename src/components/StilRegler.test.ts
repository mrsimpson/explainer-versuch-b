import { expect, test } from "vite-plus/test";
import { check, generate, reason, solution, wrong } from "./StilRegler.ts";

test("for many numbers: four different words, the action words are in the sentence", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed);
    expect(new Set(task.woerter).size).toBe(4);
    for (const w of task.tragend) expect(task.satz).toContain(w.split(" ")[0]);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(check(task, { stufe: task.stufen[0] ?? 1, woerter: task.woerter })).toBe(false);
    expect(reason(task, wrong(task))).toContain("Stufe");
  }
});
