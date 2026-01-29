export function createCards(suits, values) {
  if (new Set(suits).size !== suits.length || new Set(values).size !== values.length) return "Invalid inputs"

  if (!Array.isArray(suits) || !Array.isArray(values)) throw new Error("this is not an array")
  
  let cards = [];
  suits.flatMap((suit) => values.map((value) => cards.push({ suit, value })));
  return cards
}
