import { describe, expect, it } from "vitest";
import { isObject, mergeDeep } from "./objects";

describe("objects utils", () => {
  describe("isObject", () => {
    it("should return true for plain objects", () => {
      expect(isObject({})).toBe(true);
      expect(isObject({ a: 1 })).toBe(true);
    });

    it("should return false for arrays and primitives", () => {
      expect(isObject([])).toBe(false);
      expect(isObject([1, 2])).toBe(false);
      expect(isObject(null as any)).toBe(false);
      expect(isObject(undefined as any)).toBe(false);
      expect(isObject("string" as any)).toBe(false);
      expect(isObject(123 as any)).toBe(false);
    });
  });

  describe("mergeDeep", () => {
    it("should return target if no sources provided", () => {
      const target = { a: 1 };
      expect(mergeDeep(target)).toEqual({ a: 1 });
    });

    it("should merge shallow properties", () => {
      const target = { a: 1, b: 2 };
      const source = { b: 3, c: 4 };
      expect(mergeDeep(target, source)).toEqual({ a: 1, b: 3, c: 4 });
    });

    it("should recursively merge nested objects", () => {
      const target = {
        browser: {
          headless: true,
          viewport: { width: 1280, height: 720 },
        },
      };
      const source = {
        browser: {
          viewport: { height: 900 },
          extra: true,
        },
      };
      expect(mergeDeep(target, source)).toEqual({
        browser: {
          headless: true,
          viewport: { width: 1280, height: 900 },
          extra: true,
        },
      });
    });

    it("should merge multiple sources in order", () => {
      const target = { a: 1, b: { c: 2 } };
      const source1 = { b: { d: 3 } };
      const source2 = { a: 10, b: { e: 4 } };
      expect(mergeDeep(target, source1, source2)).toEqual({
        a: 10,
        b: { c: 2, d: 3, e: 4 },
      });
    });
  });
});
