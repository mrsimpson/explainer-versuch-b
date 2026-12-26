import { expect, test } from "vite-plus/test";
import { check, describe, generate, reason, solution, wrong, type Props } from "./ZweiEbenen.ts";

const item = {
  situation: "In der Küche.",
  speaker: "Mutter",
  utterance: "Du hast schon wieder das Licht angelassen.",
  sache: ["Das Licht brennt.", "Strom ist teuer.", "Die Lampe ist kaputt."],
  beziehung: ["Ich ärgere mich.", "Ich sorge mich.", "Ich freue mich."],
  signal: "„schon wieder“ heißt: Das passiert öfter.",
};
const props: Props = { tasks: [item, { ...item, speaker: "Vater" }] };

test("only both fitting readings are right, for many task numbers", () => {
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed, props);
    expect(generate(seed, props)).toEqual(task);
    expect([...task.orderSache].sort((a, b) => a - b)).toEqual([0, 1, 2]);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect(check(task, { sache: 0, beziehung: 2 })).toBe(false);
  }
});

test("the reason names the level that does not fit, never its reading", () => {
  const task = generate(1, props);
  const onlyRelation = reason(task, { sache: 0, beziehung: 1 }, props) ?? "";
  expect(onlyRelation).toContain("schon wieder");
  expect(onlyRelation).not.toContain("Sachebene:");
  expect(onlyRelation).not.toContain(item.beziehung[0]);
  expect(reason(task, { sache: 1, beziehung: 0 }, props)).toContain("Sachebene:");
  expect(reason(task, { sache: 0, beziehung: 0 }, props)).toBeUndefined();
  expect(describe(task, props, "de").solution).toContain("Ich ärgere mich.");
});
