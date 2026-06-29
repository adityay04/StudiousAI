import Hero from "../components/Hero";
import NoteInput from "../components/NoteInput";
import SummaryCard from "../components/SummaryCard";
import FlashcardList from "../components/FlashcardList";
import FeatureSection from "../components/FeatureSection";

function Home() {
  return (
    <>
      <Hero />
      <NoteInput />
      <SummaryCard />
      <FlashcardList />
      <FeatureSection />
    </>
  );
}

export default Home;