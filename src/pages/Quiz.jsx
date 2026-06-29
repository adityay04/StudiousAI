import { useState } from "react";
import { useStudy } from "../context/StudyContext";
import QuizCard from "../components/QuizCard";
import QuizResult from "../components/QuizResult";
import Loader from "../components/Loader";

function Quiz() {
  const { quiz, loading } = useStudy();

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [finished, setFinished] = useState(false);

  if (loading) return <Loader />;
  if (!quiz.length) return <p className="p-10">Generate quiz first.</p>;

  const q = quiz[current];

  const handleSelect = (opt) => {
    setSelected(opt);

    if (opt === q.answer) {
      setScore((s) => s + 1);
    }

    setTimeout(() => {
      if (current + 1 < quiz.length) {
        setCurrent((c) => c + 1);
        setSelected(null);
      } else {
        setFinished(true);
      }
    }, 700);
  };

  const retry = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  };

  if (finished) {
    return (
      <QuizResult
        score={score}
        total={quiz.length}
        onRetry={retry}
      />
    );
  }

  return (
    <div className="mx-auto mt-10 max-w-3xl px-6">
      <h1 className="mb-6 text-2xl font-bold text-violet-400">
        Question {current + 1} / {quiz.length}
      </h1>

      <QuizCard
        question={q.question}
        options={q.options}
        answer={q.answer}
        selected={selected}
        onSelect={handleSelect}
      />
    </div>
  );
}

export default Quiz;