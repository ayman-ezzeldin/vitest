import { describe, it, expect } from "vitest";
import { createCards } from "../src/createCards";

describe("createCards", () => {
  let suits = ["hearts", "spades", "clubs", "diamonds"];
  let values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

  it("should return an array", () => {
    let result = createCards(suits, values);
    expect(Array.isArray(result)).toBe(true);
  })

  it("should length to be 52", () => {
    let res = createCards(suits, values);
    expect(res.length).toBe(52);
  })
// for using throw it should be callback function
  it("should throw error of not valid", () => {
  expect(() => createCards("dk", values)).toThrow(/not an array/);
  })

  // toContainEqual to know if the element is in the array
  it("check find the card", () => {
  expect(createCards(suits, values)).toContainEqual({suit:"hearts",value: 'A'});
  })

  // we make it just for the specific element
  it("should have the correct first element", () => {
    const res = createCards(suits, values);

    expect(res[0]).toHaveProperty("suit", "hearts");
    expect(res[0]).toHaveProperty("value", "A");
  });

})