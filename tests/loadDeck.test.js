import { describe, it, expect } from "vitest";
import { loadDeck } from "../src/loadDeck";

describe("loadDeck", () => {
  
  it("should return a promise", () => {
    let res = loadDeck()
    expect(res).instanceOf(Promise)
  })
  
  it("should return a resolve", async () => {
    let res = loadDeck("one")
    await expect(res).resolves.toBeDefined()
    await expect(res).resolves.toHaveProperty("values")
  })

  it("should return a reject", async () => {
    let res = loadDeck("")
    await expect(res).rejects.toBeInstanceOf(Error)
    await expect(res).rejects.toThrow(/Deck not found/)
  })

  it("get the values", async () => {
    let res = await loadDeck("one")

    // using asymmetric matchers
    expect(res).toEqual(
      expect.objectContaining({
        suits: expect.any(Array),
        values: expect.any(Array),
      })
    )

    // using toBeInstanceOf
    expect(res).toBeInstanceOf(Object)
    expect(res).toHaveProperty("values")
    expect(res).toHaveProperty("suits")
    expect(Array.isArray(res.values)).toBeTruthy()
    expect(Array.isArray(res.suits)).toBeTruthy()
    expect(res.values.length).toBe(13)
  })
})