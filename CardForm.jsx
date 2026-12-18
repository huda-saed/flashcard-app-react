import { useState } from "react";

// Form for adding a new card
export default function CardForm({ onAdd }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading

    if (question.trim() === "" || answer.trim() === "") {
      setError("Please fill in both the question and the answer.");
      setMessage("");
      return;
    }

    onAdd(question.trim(), answer.trim());
    setQuestion("");
    setAnswer("");
    setError("");
    setMessage("Card added! Add another or go to Study.");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add a new card</h2>

      <label htmlFor="question">Question</label>
      <textarea
        id="question"
        rows="3"
        placeholder="e.g. What is the capital of Kenya?"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <label htmlFor="answer">Answer</label>
      <textarea
        id="answer"
        rows="3"
        placeholder="e.g. Nairobi"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {message && (
        <p className="success" role="status">
          {message}
        </p>
      )}

      <button type="submit" className="btn primary">
        Add Card
      </button>
    </form>
  );
}
