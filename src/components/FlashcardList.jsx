import { useStudy } from "../context/StudyContext";
import Flashcard from "./Flashcard";
import Loader from "./Loader";

function FlashcardList() {
  const { flashcards, loading } = useStudy();

  if (loading) return <Loader />;
  if (!flashcards.length) return null;

  return (
    <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 px-6 md:grid-cols-2">
      {flashcards.map((card, idx) => (
        <Flashcard key={idx} card={card} />
      ))}
    </div>
  );
}

export default FlashcardList;