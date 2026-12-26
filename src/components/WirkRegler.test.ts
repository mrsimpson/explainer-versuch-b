import { expect, test } from "vite-plus/test";
import { check, generate, reason, solution, wrong, type Mittel } from "./WirkRegler.ts";

test("for many numbers: the solution is right, every count of means occurs", () => {
  const counts = new Set<number>();
  for (let seed = 1; seed <= 300; seed++) {
    const task = generate(seed);
    counts.add(task.mittel.length);
    expect(task.teile.length).toBeGreaterThan(0);
    expect(task.teile.filter((t) => t.mittel)).toHaveLength(task.mittel.length);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    const extra: Mittel = task.mittel.includes("Schlagwort") ? "Verallgemeinerung" : "Schlagwort";
    if (!task.mittel.includes(extra))
      expect(reason(task, { stufe: task.stufen[0] ?? 1, mittel: [...task.mittel, extra] })).toContain(extra);
  }
  expect([...counts].sort((a, b) => a - b)).toEqual([0, 1, 2, 3]);
});

test("either name of a question counts, also both at once", () => {
  const seed = Array.from({ length: 300 }, (_, i) => i + 1).find((s) =>
    generate(s).mittel.includes("suggestive Frage"),
  );
  const task = generate(seed ?? 1);
  const renamed = task.mittel.map((m): Mittel => (m === "suggestive Frage" ? "rhetorische Frage" : m));
  expect(check(task, { stufe: task.stufen[0] ?? 1, mittel: renamed })).toBe(true);
  expect(check(task, { stufe: task.stufen[0] ?? 1, mittel: [...renamed, "suggestive Frage"] })).toBe(true);
  expect(check(task, { stufe: task.stufen[0] ?? 1, mittel: task.mittel.filter((m) => m !== "suggestive Frage") })).toBe(
    false,
  );
});
