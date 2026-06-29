function QuizResult({ score, total, onRetry }) {
  return (
    <div className="mx-auto mt-10 max-w-3xl text-center">
      <h2 className="text-3xl font-bold text-indigo-400">
        Quiz Completed 🎉
      </h2>

      <p className="mt-4 text-xl text-zinc-300">
        Score: {score} / {total}
      </p>

      <button
        onClick={onRetry}
        className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-semibold"
      >
        Retry Quiz
      </button>
    </div>
  );
}

export default QuizResult;