import { expect, test } from "vitest";

import ComplementaryColor from "./opposite-color";

test("should wrap to zero if necessary", () => {
  const compl = ComplementaryColor("888");
  expect(compl).toEqual("000");
});

test("should parse hex digits that are letters", () => {
  expect(ComplementaryColor("19E")).toEqual("916");
});

test("should return hex digits that are letters", () => {
  expect(ComplementaryColor("75C")).toEqual("fd4");
});

test("should increase all the digits by 8", () => {
  expect(ComplementaryColor("000")).toEqual("888");
});

test("treats lowercase and uppercase hex input identically", () => {
  expect(ComplementaryColor("abc")).toEqual(ComplementaryColor("ABC"));
});

test("wraps F (15) to 7", () => {
  // 15 + 8 = 23, mod 16 = 7
  expect(ComplementaryColor("FFF")).toEqual("777");
});

test("is its own inverse — applying twice returns the original", () => {
  // (n + 8) + 8 mod 16 == n
  const original = "3a9";
  const twice = ComplementaryColor(ComplementaryColor(original));
  expect(twice).toEqual(original);
});
