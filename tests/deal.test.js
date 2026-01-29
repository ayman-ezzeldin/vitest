import { describe, it, expect } from "vitest";
import { createCards } from "../src/createCards";
import { deal } from "../src/deal";

describe("deal", () => {
  const suits = ["Hearts", "Diamonds", "Clubs", "Spades"];
  const values = [
    "Ace",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "Jack",
    "Queen",
    "King",
  ];
  const cards = createCards(suits, values);
  const hands = deal(cards,5, 4);

  it("deals the correct number of hands", () => {

    expect(hands).toHaveLength(4)
  });

  it("deals each hand the correct number of cards", () => {
    expect(hands[0]).toHaveLength(5);
    expect(hands[3]).toHaveLength(5);
  });
});
