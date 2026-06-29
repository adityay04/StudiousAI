import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="mx-auto mt-20 flex max-w-6xl flex-col items-center px-6 text-center">
      <motion.span
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-5 py-2 text-sm font-medium text-indigo-300"
      >
        AI Powered Learning
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: .15 }}
        className="mt-8 text-5xl font-extrabold leading-tight md:text-7xl"
      >
        Learn Smarter

        <span className="mt-2 block bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
          Not Harder.
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: .3 }}
        className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400"
      >
        Turn notes into concise summaries, flashcards, and quizzes with AI.
        Learn using active recall instead of passive reading.
      </motion.p>

      <motion.a
        href="#study"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: .45 }}
        className="mt-10 rounded-xl bg-indigo-600 px-8 py-4 font-semibold transition hover:bg-indigo-500"
      >
        Start Studying
      </motion.a>
    </section>
  );
}

export default Hero;