import { describe, test, expect } from "@jest/globals";
import { merge } from "../src/merge";

describe("merge", () => {
  test("merge sample collections", () => {
    const c1 = [1, 4, 7, 10];
    const c2 = [15, 11, 8, 5, 2];
    const c3 = [3, 6, 9, 12];

    expect(merge(c1, c2, c3)).toEqual([
      1, 2, 3, 4, 5, 6,
      7, 8, 9, 10, 11, 12, 15
    ]);
  });

  test("empty arrays", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  test("one empty collection", () => {
    expect(
      merge([1, 2, 3], [], [4, 5])
    ).toEqual([1, 2, 3, 4, 5]);
  });

  test("duplicate values", () => {
    expect(
      merge([1, 3, 3], [5, 3, 2], [3, 4])
    ).toEqual([1, 2, 3, 3, 3, 3, 4, 5]);
  });

  test("negative values", () => {
    expect(
      merge([-5, -2, 0], [10, 2, -1], [1, 3])
    ).toEqual([-5, -2, -1, 0, 1, 2, 3, 10]);
  });
});