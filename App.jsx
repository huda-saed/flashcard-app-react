import { useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage.js";
import sampleCards from "./data/sampleCards.js";
import Header from "./components/Header.jsx";
import Navigation from "./components/Navigation.jsx";
import Study from "./components/Study.jsx";
import CardForm from "./components/CardForm.jsx";
import CardList from "./components/CardList.jsx";

export default function App() {
  // All cards are saved in LocalStorage under the name "flashcards"
  const [savedCards, setCards] = useLocalStorage("flashcards", sampleCards);
  const [view, setView] = useState("study"); // "study", "add" or "all"
  const [index, setIndex] = useState(0); // which card is being studied

  // Safety check in case the saved data is not a list
  const cards = Array.isArray(savedCards) ? savedCards : [];

  // If the last card was deleted, index could point past the end. Keep it in range.
  const safeIndex = Math.min(index, Math.max(cards.length - 1, 0));

  function handleAdd(question, answer) {
    const newCard = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      question,
      answer,
    };
    setCards([...cards, newCard]);
  }

  function handleDelete(id) {
    setCards(cards.filter((card) => card.id !== id));
  }

  // From the "All Cards" list: jump to that card in Study view
  function handleStudy(cardIndex) {
    setIndex(cardIndex);
    setView("study");
  }

  return (
    <div className="page">
      <main className="app">
        <Header total={cards.length} />
        <Navigation view={view} onChange={setView} />

        <section className="content">
          {view === "study" && (
            <Study
              cards={cards}
              index={safeIndex}
              onChangeIndex={setIndex}
              onDelete={handleDelete}
              onGoToAdd={() => setView("add")}
            />
          )}
          {view === "add" && <CardForm onAdd={handleAdd} />}
          {view === "all" && (
            <CardList
              cards={cards}
              onStudy={handleStudy}
              onDelete={handleDelete}
              onGoToAdd={() => setView("add")}
            />
          )}
        </section>
      </main>
    </div>
  );
}
