// One flip card. Click it (or press Enter / Space) to flip.
// The flip animation is done in CSS (see .flip-card in App.css).
export default function FlashCard({ card, flipped, onFlip }) {
  function handleKeyDown(event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onFlip();
    }
  }

  return (
    <div
      className={`flip-card ${flipped ? "flipped" : ""}`}
      role="button"
      tabIndex={0}
      aria-label={flipped ? "Showing answer. Click to show question." : "Showing question. Click to show answer."}
      onClick={onFlip}
      onKeyDown={handleKeyDown}
    >
      <div className="flip-card-inner">
        <div className="flip-face front">
          <span className="face-label">Question</span>
          <p className="face-text">{card.question}</p>
          <span className="face-hint">Click to flip</span>
        </div>
        <div className="flip-face back">
          <span className="face-label">Answer</span>
          <p className="face-text">{card.answer}</p>
          <span className="face-hint">Click to flip back</span>
        </div>
      </div>
    </div>
  );
}
