import { Brain, BookOpen, FileText } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Flashcards",
    description:
      "Generate interactive flashcards for quick revision and active recall.",
  },
  {
    icon: BookOpen,
    title: "Quiz Generator",
    description:
      "Test yourself with AI-generated multiple choice questions.",
  },
  {
    icon: FileText,
    title: "Smart Summary",
    description:
      "Convert long notes into concise, exam-ready summaries.",
  },
];

function FeatureSection() {
  return (
    <section className="mx-auto mt-24 grid max-w-6xl gap-8 px-6 md:grid-cols-3">
      {features.map((feature) => {
        const Icon = feature.icon;

        return (
          <div
            key={feature.title}
            className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-8 backdrop-blur transition hover:-translate-y-2 hover:border-indigo-500"
          >
            <Icon className="mb-6 text-indigo-400" size={40} />

            <h2 className="text-2xl font-bold">
              {feature.title}
            </h2>

            <p className="mt-4 leading-7 text-zinc-400">
              {feature.description}
            </p>
          </div>
        );
      })}
    </section>
  );
}

export default FeatureSection;