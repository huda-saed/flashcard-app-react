// Shows every card in a list, with Study and Delete buttons
export default function CardList({ cards, onStudy, onDelete, onGoToAdd }) {
  if (cards.length === 0) {
    return (
      <div className="empty">
        <h2>No flashcards yet</h2>
        <p>Your cards will appear here.</p>
        <button className="btn primary" onClick={onGoToAdd}>
          Add a card
        </button>
      </div>
    );
  }

  return (
    <ul className="list">
      {cards.map((card, i) => (
        <li key={card.id} className="list-item">
          <div className="list-text">
            <p className="list-question">{card.question}</p>
            <p className="list-answer">{card.answer}</p>
          </div>
          <div className="list-actions">
            <button className="btn small secondary" onClick={() => onStudy(i)}>
              Study
            </button>
            <button className="btn small danger" onClick={() => onDelete(card.id)}>
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
