import { expect, test } from "vite-plus/test";
import { check, generate, reason, solution, wrong, type Props } from "./Regler.ts";

const poles = { links: "Dialekt", rechts: "Standardsprache" };
const einordnen: Props = {
  ...poles,
  modus: "einordnen",
  tasks: [{ text: "Ik weeß nich.", stufen: [1, 2], merkmale: ["Laut", "Wort", "Grammatik"], zeigt: [0], hinweis: "H" }],
};
const fassung: Props = {
  ...poles,
  modus: "fassung",
  tasks: [{ text: "Botschaft", ziel: 1, fassungen: ["a", "b", "c"], hinweis: "H" }],
};
const reihe: Props = { ...poles, modus: "reihe", tasks: [{ reihe: ["a", "b", "c"], hinweis: "H" }] };

test("solution is right and a wrong answer is not, in every mode and for many numbers", () => {
  for (const props of [einordnen, fassung, reihe]) {
    for (let seed = 1; seed <= 200; seed++) {
      const task = generate(seed, props);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(check(task, {})).toBe(false);
      if (props.modus === "reihe") expect(check(task, { reihe: task.mischung })).toBe(false);
    }
  }
});

test("both allowed stages count; features must match exactly", () => {
  const task = generate(1, einordnen);
  expect(check(task, { stufe: 2, merkmale: [0] })).toBe(true);
  expect(check(task, { stufe: 2, merkmale: [0, 1] })).toBe(false);
  expect(reason(task, { stufe: 2, merkmale: [0, 1] }, einordnen)).toContain("„Wort“");
  expect(reason(task, { stufe: 2, merkmale: [] }, einordnen)).toContain("nicht alle");
  expect(reason(task, { stufe: 5, merkmale: [0] }, einordnen)).toContain("Stufe passt noch nicht");
});

test("a feature one can argue either way may be ticked or left out", () => {
  const task = { ...generate(1, einordnen), auch: [2] };
  expect(check(task, { stufe: 1, merkmale: [0] })).toBe(true);
  expect(check(task, { stufe: 1, merkmale: [0, 2] })).toBe(true);
  expect(check(task, { stufe: 1, merkmale: [2] })).toBe(false);
});
