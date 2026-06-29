import { useEffect } from "react";
import { useStudy } from "../context/StudyContext";
import { getDecks, deleteDeck } from "../utils/localStorage";
import toast from "react-hot-toast";

function SavedDecks() {
  const { savedDecks, setSavedDecks } = useStudy();

  useEffect(() => {
    setSavedDecks(getDecks());
  }, []);

  const handleDelete = (id) => {
    const updated = deleteDeck(id);
    setSavedDecks(updated);
    toast.success("Deleted");
  };

  if (!savedDecks.length) {
    return (
      <div className="p-10 text-zinc-400">
        No saved decks yet.
      </div>
    );
  }

  return (
    <div className="mx-auto mt-10 max-w-5xl px-6">
      <h1 className="text-3xl font-bold text-indigo-400">
        Saved Decks
      </h1>

      <div className="mt-6 grid gap-6">
        {savedDecks.map((deck) => (
          <div
            key={deck.id}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-violet-400">
                {deck.title}
              </h2>

              <button
                onClick={() => handleDelete(deck.id)}
                className="text-red-400"
              >
                Delete
              </button>
            </div>

            <p className="mt-3 text-sm text-zinc-400">
              Type: {deck.type}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SavedDecks;