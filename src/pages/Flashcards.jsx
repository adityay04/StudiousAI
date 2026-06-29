import { useStudy } from "../context/StudyContext";
import Flashcard from "../components/Flashcard";
import Loader from "../components/Loader";

function Flashcards() {
  const { flashcards, loading } = useStudy();

  if (loading) return <Loader />;

  if (!flashcards.length) {
    return (
      <div className="p-10 text-zinc-400">
        No flashcards yet. Generate them from Home.
      </div>
    );
  }

  return (
    <div className="mx-auto mt-10 max-w-5xl px-6">
      <h1 className="mb-6 text-3xl font-bold text-violet-400">
        Flashcards
      </h1>

      <div className="grid gap-6 md:grid-cols-2">
        {flashcards.map((card, idx) => (
          <Flashcard key={idx} card={card} />
        ))}
      </div>
    </div>
  );
}

export default Flashcards;