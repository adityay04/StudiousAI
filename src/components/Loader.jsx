function Loader() {
  return (
    <div className="mx-auto mt-6 flex max-w-5xl items-center gap-3 px-6 text-zinc-400">
      <div className="h-4 w-4 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
      Generating AI response...
    </div>
  );
}

export default Loader;