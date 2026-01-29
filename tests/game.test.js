import { describe, it, expect, vi } from "vitest";
import { loadDeck } from "../src/loadDeck";
import { startGame } from "../src/helper/game";
import { beforeEach } from "vitest";


vi.mock("../src/loadDeck", () => ({
  loadDeck: vi.fn(),
}));

describe("startGame Logic", () => {
  beforeEach(() => {
    vi.clearAllMocks(); // ينظف جميع الـ mocks قبل كل اختبار تلقائياً
  });

  it("should start game successfully with mocked data", async () => {
    const mockData = { suits: ["MockSuit1", "MockSuit2"], values: ["A"] };
    loadDeck.mockResolvedValue(mockData);

    const result = await startGame("any-id");

    expect(result).toBe("Game started with 2 suits");
    expect(loadDeck).toHaveBeenCalledWith("any-id");

  });

  it("should return failure message when deck is not found", async () => {

    loadDeck.mockRejectedValue(new Error("Deck not found"));
    const result = await startGame("wrong-id");

    expect(result).toBe("Failed to start game");
    expect(loadDeck).toHaveBeenCalledWith("wrong-id");
    // know that loadDeck is called once in this test
    expect(loadDeck).toHaveBeenCalledTimes(1)
  });
});
