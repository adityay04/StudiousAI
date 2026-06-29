import { createContext, useContext, useState } from "react";
import { getDecks } from "../utils/localStorage";

const StudyContext = createContext();

export function StudyProvider({ children }) {
  const [notes, setNotes] = useState("");
  const [summary, setSummary] = useState("");
  const [flashcards, setFlashcards] = useState([]);
  const [quiz, setQuiz] = useState([]);

  // IMPORTANT FIX: initialize from localStorage
  const [savedDecks, setSavedDecks] = useState(() => getDecks());

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  return (
    <StudyContext.Provider
      value={{
        notes,
        setNotes,
        summary,
        setSummary,
        flashcards,
        setFlashcards,
        quiz,
        setQuiz,

        savedDecks,
        setSavedDecks,

        loading,
        setLoading,
        error,
        setError,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
}

export const useStudy = () => useContext(StudyContext);