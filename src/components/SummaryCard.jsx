import { useStudy } from "../context/StudyContext";
import Loader from "./Loader";

function SummaryCard() {
  const { summary, loading } = useStudy();

  if (loading) return <Loader />;
  if (!summary) return null;

  return (
    <div className="mx-auto mt-10 max-w-5xl px-6">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
        <h2 className="text-indigo-400 font-bold text-xl">AI Summary</h2>
        <pre className="mt-4 whitespace-pre-wrap text-zinc-300">
          {summary}
        </pre>
      </div>
    </div>
  );
}

export default SummaryCard;