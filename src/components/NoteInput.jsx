import { useStudy } from "../context/StudyContext";
import { callGroq } from "../services/groq";
import {
  summaryPrompt,
  flashcardPrompt,
  quizPrompt,
} from "../utils/prompts";
import { safeJSONParse } from "../utils/safeJson";
import { saveDeck } from "../utils/localStorage";
import toast from "react-hot-toast";

function NoteInput() {
  const {
    notes,
    setNotes,
    setSummary,
    setFlashcards,
    setQuiz,
    setSavedDecks,
    summary,
    flashcards,
    quiz,
    loading,
    setLoading,
  } = useStudy();

  // SUMMARY
  const handleSummary = async () => {
    if (!notes.trim()) return toast.error("Enter notes first");

    try {
      setLoading(true);
      const res = await callGroq(summaryPrompt(notes));
      setSummary(res);
      toast.success("Summary generated");
    } catch {
      toast.error("Summary failed");
    } finally {
      setLoading(false);
    }
  };

  // FLASHCARDS
  const handleFlashcards = async () => {
    if (!notes.trim()) return toast.error("Enter notes first");

    try {
      setLoading(true);

      const res = await callGroq(flashcardPrompt(notes));
      const parsed = safeJSONParse(res);

      if (!parsed) throw new Error("Invalid JSON");

      setFlashcards(parsed);
      toast.success("Flashcards generated");
    } catch {
      toast.error("Flashcards failed");
    } finally {
      setLoading(false);
    }
  };

  // QUIZ
  const handleQuiz = async () => {
    if (!notes.trim()) return toast.error("Enter notes first");

    try {
      setLoading(true);

      const res = await callGroq(quizPrompt(notes));
      const parsed = safeJSONParse(res);

      if (!parsed) throw new Error("Invalid JSON");

      setQuiz(parsed);
      toast.success("Quiz generated");
    } catch {
      toast.error("Quiz failed");
    } finally {
      setLoading(false);
    }
  };

  // SAVE SUMMARY
  const handleSaveSummary = () => {
    if (!summary || summary.trim() === "")
      return toast.error("No summary to save");

    const updated = saveDeck({
      type: "summary",
      content: summary,
      title: notes.slice(0, 40) || "Untitled Summary",
    });

    setSavedDecks(updated);
    toast.success("Saved summary");
  };

  // SAVE FLASHCARDS
  const handleSaveFlashcards = () => {
    if (!flashcards || flashcards.length === 0)
      return toast.error("No flashcards to save");

    const updated = saveDeck({
      type: "flashcards",
      content: flashcards,
      title: notes.slice(0, 40) || "Untitled Flashcards",
    });

    setSavedDecks(updated);
    toast.success("Saved flashcards");
  };

  // SAVE QUIZ
  const handleSaveQuiz = () => {
    if (!quiz || quiz.length === 0)
      return toast.error("No quiz to save");

    const updated = saveDeck({
      type: "quiz",
      content: quiz,
      title: notes.slice(0, 40) || "Untitled Quiz",
    });

    setSavedDecks(updated);
    toast.success("Saved quiz");
  };

  return (
    <section className="mx-auto mt-24 max-w-5xl px-6">
      <div className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-8">
        <textarea
          rows={10}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="mt-2 w-full resize-none rounded-xl border border-zinc-700 bg-zinc-950 p-5"
          placeholder="Paste notes..."
        />

        {/* GENERATE */}
        <div className="mt-6 flex flex-wrap gap-4">
          <button onClick={handleSummary} className="bg-indigo-600 px-5 py-3 rounded-xl">
            Generate Summary
          </button>

          <button onClick={handleFlashcards} className="bg-violet-600 px-5 py-3 rounded-xl">
            Generate Flashcards
          </button>

          <button onClick={handleQuiz} className="bg-cyan-600 px-5 py-3 rounded-xl">
            Generate Quiz
          </button>
        </div>

        {/* SAVE */}
        <div className="mt-4 flex flex-wrap gap-3">
          <button onClick={handleSaveSummary} className="bg-green-600 px-4 py-2 rounded-lg text-sm">
            Save Summary
          </button>

          <button onClick={handleSaveFlashcards} className="bg-green-600 px-4 py-2 rounded-lg text-sm">
            Save Flashcards
          </button>

          <button onClick={handleSaveQuiz} className="bg-green-600 px-4 py-2 rounded-lg text-sm">
            Save Quiz
          </button>
        </div>
      </div>
    </section>
  );
}

export default NoteInput;