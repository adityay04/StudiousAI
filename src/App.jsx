import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Flashcards from "./pages/Flashcards";
import Quiz from "./pages/Quiz";
import SavedDecks from "./pages/SavedDecks";

function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-zinc-950 text-white">
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />

      <div className="absolute right-0 top-32 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />

      <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/flashcards" element={<Flashcards />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/saved" element={<SavedDecks />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;