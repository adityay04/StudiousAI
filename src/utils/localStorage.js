const KEY = "study_decks";

export function getDecks() {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
}

export function saveDeck(deck) {
  const decks = getDecks();

  const newDeck = {
    id: Date.now(),
    ...deck,
  };

  const updated = [newDeck, ...decks];

  localStorage.setItem(KEY, JSON.stringify(updated));

  return updated;
}

export function deleteDeck(id) {
  const decks = getDecks().filter((d) => d.id !== id);
  localStorage.setItem(KEY, JSON.stringify(decks));
  return decks;
}