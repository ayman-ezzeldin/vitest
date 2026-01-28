import { describe, it, expect } from "vitest";
import { longestWord } from "../src/example";

describe("example.longesWord", () => {
  it("return the longest word", () => {
    expect(longestWord("hello", "world")).toBe("world")
  })

  it("trimination logic", () => {
    expect(longestWord("   ", "ay")).toBe("ay")
  })
})