const TABS = [
  { id: "study", label: "Study" },
  { id: "add", label: "Add Card" },
  { id: "all", label: "All Cards" },
];

export default function Navigation({ view, onChange }) {
  return (
    <nav className="nav" aria-label="Main">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          className={`nav-button ${view === tab.id ? "active" : ""}`}
          aria-current={view === tab.id ? "page" : undefined}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
