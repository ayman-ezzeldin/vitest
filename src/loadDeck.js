let DECK = {
  one: {
    suits: ["hearts", "spades", "clubs", "diamonds"],
    values: ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]
  },
  two: {
    suits: ["heart", "spade", "club", "diamond"],
    values: ["B", "1", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]
  }
}

export function loadDeck(id="one") {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let deck = DECK[id];
      if (!deck) {
        reject(new Error("Deck not found"));
        return
      }
      
      let suits = [...deck.suits];
      let values = [...deck.values];

      resolve({ suits, values });
      
    }, 0);
  })
}
