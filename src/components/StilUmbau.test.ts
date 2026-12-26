import { expect, test } from "vite-plus/test";
import { BAUPLAENE, falsche, fassung, nominalsatz, verbalsatz } from "./Stil.ts";
import { check, generate, reason, solution, wrong } from "./StilUmbau.ts";

test("the examples of the content guide come out as written", () => {
  const f = fassung(1);
  expect(verbalsatz(f)).toBe("Nachdem der Kühlschrank auf dem Dach gelandet war, begrüßten ihn die Möwen.");
  expect(nominalsatz(f)).toBe("Nach der Landung des Kühlschranks auf dem Dach erfolgte die Begrüßung durch die Möwen.");
});

test("for many numbers: four different sentences, one right; cards give the solution", () => {
  const seen = new Set<string>();
  const directions = new Set<string>();
  for (let seed = 1; seed <= 200; seed++) {
    for (const schwer of [false, true]) {
      const task = generate(seed, { schwer });
      seen.add(task.loesung);
      directions.add(task.ziel);
      expect(new Set(task.optionen.map((o) => o.satz)).size).toBe(4);
      expect(task.optionen.filter((o) => check(task, { satz: o.satz }))).toHaveLength(1);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(new Set(task.karten).size).toBe(6);
      const rest = task.karten.filter((k) => task.loesung.includes(k));
      expect(rest.length).toBeGreaterThanOrEqual(4);
      expect(reason(task, wrong(task), { schwer })).toContain("Aus „");
    }
  }
  expect(directions.size).toBe(2);
  expect(seen.size).toBeGreaterThanOrEqual(30);
});

test("every pattern has three wrong versions that differ from the right one", () => {
  for (const plan of BAUPLAENE) {
    for (const subjekt of plan.subjekte) {
      for (const ziel of ["nominal", "verbal"] as const) {
        const right = ziel === "nominal" ? nominalsatz({ plan, subjekt }) : verbalsatz({ plan, subjekt });
        for (const { satz } of falsche({ plan, subjekt }, ziel)) expect(satz).not.toBe(right);
      }
    }
  }
});
