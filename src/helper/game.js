import { loadDeck } from "../loadDeck";

export async function startGame(deckId) {
  try {
    const data = await loadDeck(deckId);
    return `Game started with ${data.suits.length} suits`;
  } catch (error) {
    return "Failed to start game";
  }
}
