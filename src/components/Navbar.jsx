import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="border-b border-zinc-800 bg-zinc-950">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight"
        >
          StudyAI
        </Link>

        <div className="flex items-center gap-8">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/flashcards">Flashcards</NavLink>
          <NavLink to="/quiz">Quiz</NavLink>
          <NavLink to="/saved">Saved</NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;