function QuizCard({ question, options, answer, onSelect, selected }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
      <h3 className="text-lg font-semibold text-indigo-400">
        {question}
      </h3>

      <div className="mt-4 grid gap-3">
        {options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => !selected && onSelect(opt)}
            className={`rounded-xl px-4 py-2 text-left transition ${
              selected
                ? opt === answer
                  ? "bg-green-600"
                  : selected === opt
                  ? "bg-red-600"
                  : "bg-zinc-800"
                : "bg-zinc-800 hover:bg-zinc-700"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuizCard;