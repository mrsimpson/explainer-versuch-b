import { expect, test } from "vite-plus/test";
import { STUFEN, stufenName } from "./ReglerLeiste.ts";

test("each of the five stages has a name of its own with the poles", () => {
  const names = STUFEN.map((n) => stufenName(n, "Dialekt", "Standardsprache"));
  expect(new Set(names).size).toBe(5);
  expect(names[0]).toBe("ganz bei „Dialekt“");
  expect(names[4]).toBe("ganz bei „Standardsprache“");
});
