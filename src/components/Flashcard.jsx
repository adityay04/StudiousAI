import { useState } from "react";

function Flashcard({ card }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      onClick={() => setFlipped(!flipped)}
      className="cursor-pointer rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition hover:scale-[1.02]"
    >
      {!flipped ? (
        <>
          <h3 className="text-indigo-400 font-semibold">Question</h3>
          <p className="mt-3 text-zinc-300">{card.question}</p>
        </>
      ) : (
        <>
          <h3 className="text-violet-400 font-semibold">Answer</h3>
          <p className="mt-3 text-zinc-300">{card.answer}</p>
        </>
      )}
    </div>
  );
}

export default Flashcard;