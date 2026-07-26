/** Returns a new array without the last count items. */
export function dropRight<T>(values: readonly T[], count = 1): T[] {
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError("Drop count must be a non-negative integer");
  }
  return values.slice(0, Math.max(0, values.length - count));
}
