export default function Header({ total }) {
  return (
    <header className="header">
      <h1>Flashcards</h1>
      <span className="total-badge">
        {total} {total === 1 ? "card" : "cards"}
      </span>
    </header>
  );
}
