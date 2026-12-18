import { useState } from "react";
import FlashCard from "./FlashCard.jsx";

// Shows one card at a time with Previous / Next / Delete buttons
export default function Study({ cards, index, onChangeIndex, onDelete, onGoToAdd }) {
  const [flipped, setFlipped] = useState(false);

  // Nothing to study yet
  if (cards.length === 0) {
    return (
      <div className="empty">
        <h2>No flashcards yet</h2>
        <p>Create your first card to start studying.</p>
        <button className="btn primary" onClick={onGoToAdd}>
          Add a card
        </button>
      </div>
    );
  }

  const card = cards[index];

  function goTo(newIndex) {
    setFlipped(false); // always show the question side first
    onChangeIndex(newIndex);
  }

  // The "+ cards.length" part makes going back from card 1 wrap to the last card
  function handlePrevious() {
    goTo((index - 1 + cards.length) % cards.length);
  }

  function handleNext() {
    goTo((index + 1) % cards.length);
  }

  function handleDelete() {
    setFlipped(false);
    onDelete(card.id);
  }

  return (
    <div className="study">
      <p className="progress">
        Card {index + 1} of {cards.length}
      </p>

      {/* key makes React create a fresh card each time, so the answer is never revealed early */}
      <FlashCard
        key={card.id}
        card={card}
        flipped={flipped}
        onFlip={() => setFlipped(!flipped)}
      />

      <div className="study-controls">
        <button className="btn secondary" onClick={handlePrevious}>
          Previous
        </button>
        <button className="btn primary" onClick={handleNext}>
          Next
        </button>
      </div>

      <button className="btn danger-link" onClick={handleDelete}>
        Delete this card
      </button>
    </div>
  );
}
