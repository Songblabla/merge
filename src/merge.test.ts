import { merge } from "./merge";

describe("merge(collection1, collection2, collection3)", () => {
  // ─── Basic functionality ────────────────────────────────────────────────────

  test("merges three non-overlapping arrays into ascending order", () => {
    const c1 = [1, 4, 7];       // ascending
    const c2 = [9, 6, 3];       // descending
    const c3 = [2, 5, 8];       // ascending
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test("merges three overlapping arrays into ascending order", () => {
    const c1 = [1, 3, 5];       // ascending
    const c2 = [6, 4, 2];       // descending
    const c3 = [1, 3, 5];       // ascending
    expect(merge(c1, c2, c3)).toEqual([1, 1, 2, 3, 3, 4, 5, 5, 6]);
  });

  // ─── Duplicate values ───────────────────────────────────────────────────────

  test("handles duplicate values across all three arrays", () => {
    const c1 = [2, 2, 4];
    const c2 = [4, 2, 2];
    const c3 = [2, 4, 4];
    expect(merge(c1, c2, c3)).toEqual([2, 2, 2, 2, 2, 4, 4, 4, 4]);
  });

  test("handles all identical values", () => {
    const c1 = [5, 5, 5];
    const c2 = [5, 5, 5];
    const c3 = [5, 5, 5];
    expect(merge(c1, c2, c3)).toEqual([5, 5, 5, 5, 5, 5, 5, 5, 5]);
  });

  // ─── Edge cases: empty arrays ───────────────────────────────────────────────

  test("returns sorted result when collection_1 is empty", () => {
    const c1: number[] = [];
    const c2 = [5, 3, 1];
    const c3 = [2, 4, 6];
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test("returns sorted result when collection_2 is empty", () => {
    const c1 = [1, 3, 5];
    const c2: number[] = [];
    const c3 = [2, 4, 6];
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test("returns sorted result when collection_3 is empty", () => {
    const c1 = [1, 3, 5];
    const c2 = [6, 4, 2];
    const c3: number[] = [];
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test("returns empty array when all collections are empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  // ─── Edge cases: single elements ───────────────────────────────────────────

  test("handles single-element arrays", () => {
    expect(merge([3], [5], [1])).toEqual([1, 3, 5]);
  });

  test("handles single-element arrays with duplicates", () => {
    expect(merge([3], [3], [3])).toEqual([3, 3, 3]);
  });

  // ─── Edge cases: negative numbers ──────────────────────────────────────────

  test("handles negative numbers", () => {
    const c1 = [-5, -3, -1];    // ascending
    const c2 = [4, 2, 0];       // descending
    const c3 = [-4, -2, 3];     // ascending
    expect(merge(c1, c2, c3)).toEqual([-5, -4, -3, -2, -1, 0, 2, 3, 4]);
  });

  test("handles mix of negative and positive numbers", () => {
    const c1 = [-10, 0, 10];
    const c2 = [6, -2, -8];
    const c3 = [-5, 3, 7];
    expect(merge(c1, c2, c3)).toEqual([-10, -8, -5, -2, 0, 3, 6, 7, 10]);
  });

  // ─── Edge cases: unequal lengths ───────────────────────────────────────────

  test("handles arrays of different lengths", () => {
    const c1 = [1];
    const c2 = [10, 8, 6, 4, 2];
    const c3 = [3, 5, 7, 9];
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  // ─── Already-merged scenario ────────────────────────────────────────────────

  test("handles when one collection spans the full range", () => {
    const c1 = [1, 2, 3, 4, 5];
    const c2: number[] = [];
    const c3: number[] = [];
    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5]);
  });
});
