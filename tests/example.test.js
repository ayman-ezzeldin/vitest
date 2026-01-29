import { describe, it, expect } from "vitest";
import { longestWord, isPrime } from "../src/example";

describe("example.longesWord", () => {
  it("return the longest word", () => {
    expect(longestWord("hello", "world")).toBe("world")
  })

  it("trimination logic", () => {
    expect(longestWord("   ", "ay")).toBe("ay")
  })
})


describe("example.isPrime", () => { 
  it("should return true if number is prime", () => {
    let result = isPrime(2);
    expect(result).toBe(true)
  })

  it("should return Truethly if number is prime", () => {
    let result = isPrime(2);
    expect(result).toBeTruthy();
  });

  it("should return toBeFalsy if number is prime", () => {
    let result = isPrime(24);
    expect(result).toBeFalsy();
  });
  
  it("if the isPrime function deal with array", () => {
    let numbers = [2,3,4,5,6]
    let result = numbers.map(isPrime)
    expect(result).toStrictEqual([true, true, false, true, false]);
  });
  
  // using each for make it easy
  it.each([
    { number: 2, result: true },
    { number: 3, result: true },
    { number: 4, result: false },
    { number: 5, result: true },
    { number: 6, result: false },
  ])("if the isPrime function deal with array", ({ number, result }) => {
    expect(isPrime(number)).toBe(result);
  });

  it("if the isPrime function deal with filtered array", () => {
    let numbers = [2,3,4,5,6]
    let result = numbers.filter(isPrime)
    expect(result).toContain(5);
    expect(result).not.toContain(7);
  });

  it("catch throw error", () => {
    const badcall = () => isPrime("2");
    expect(badcall).toThrow(); // passed
    expect(badcall).toThrow("input not a number"); // passed
    // expect(badcall).toThrow("not number"); // failed
  });

  it("check the type of result", () => {
    let result = isPrime(2);
    expect(typeof result).toBe("boolean");
    expect(result).toBeTypeOf('boolean')
  });

  it("check the float vlaue", () => {
    let result = isPrime(2.5);
    expect(result).toBe(false);
  });

})