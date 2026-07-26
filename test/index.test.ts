import { describe, expect, it } from "vitest";

import { dropRight } from "../src/index.js";

describe("dropRight", () => {
  it("drops one item by default and clamps large counts", () => {
    expect(dropRight([1, 2, 3])).toEqual([1, 2]);
    expect(dropRight([1, 2], 10)).toEqual([]);
    expect(dropRight([1, 2], 0)).toEqual([1, 2]);
  });
  it.each([-1, 1.5])("rejects invalid count %s", (count) => {
    expect(() => dropRight([1], count)).toThrow(RangeError);
  });
});
