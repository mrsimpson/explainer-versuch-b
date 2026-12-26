import { expect, test } from "vite-plus/test";
import { check, generate, reason, solution, wrong, type Props } from "./Wortnetz.ts";

const net: Props = {
  modus: "verbindungen",
  arten: ["Synonym", "Gegenwort"],
  proben: ["Kannst du ersetzen?", "Dreht sich der Sinn um?"],
  tasks: [
    {
      wort: "teuer",
      kandidaten: [
        { wort: "kostspielig", art: "Synonym" },
        { wort: "billig", art: "Gegenwort" },
      ],
    },
  ],
};
const card: Props = {
  modus: "steckbrief",
  feld: "Wertung",
  werte: ["aufwertend", "neutral", "abwertend"],
  tasks: [{ wort: "Preisanpassung", wert: "aufwertend", hinweis: "Vergleiche mit „Preiserhöhung“." }],
};

test("solution is right and a wrong answer is not, for many numbers", () => {
  for (const props of [net, card]) {
    for (let seed = 1; seed <= 200; seed++) {
      const task = generate(seed, props);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(check(task, {})).toBe(false);
    }
  }
});

test("the reason gives the test of the chosen name, or the hint of the card", () => {
  const task = generate(1, net);
  expect(reason(task, { arten: ["Gegenwort", "Gegenwort"] }, net)).toBe(
    "Schau auf „kostspielig“: Du hast „Gegenwort“ gewählt. Dreht sich der Sinn um?",
  );
  expect(reason(generate(1, card), { wert: "neutral" }, card)).toContain("Preiserhöhung");
});
