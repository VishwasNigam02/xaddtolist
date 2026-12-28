import { useRef, useState } from "react";
import "./App.css";

function App() {
  const [item, setItem] = useState("");
  const [items, setItems] = useState([]);
  const inputRef = useRef(null);
  const nextId = useRef(1);

  const newItem = item.trim();

  // Runs on a click on Add and on Enter in the input
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!newItem) return;

    // An id keeps items apart even when their text is the same
    const id = nextId.current;
    nextId.current += 1;
    setItems((prevItems) => [...prevItems, { id, text: newItem }]);
    setItem("");
    inputRef.current.focus();
  };

  const removeItem = (id) => {
    setItems((prevItems) => prevItems.filter((entry) => entry.id !== id));
    // The clicked button disappears, so give keyboard users a place to go on
    inputRef.current.focus();
  };

  return (
    <main className="card">
      <h1>Add Items to List</h1>
      <form onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          name="item"
          placeholder="Type something and press Enter"
          aria-label="New item"
          autoComplete="off"
          value={item}
          onChange={(event) => setItem(event.target.value)}
        />
        <button type="submit" className="add-button" disabled={!newItem}>
          Add
        </button>
      </form>
      {items.length === 0 ? (
        <p className="empty">No items yet. Add your first one!</p>
      ) : (
        <ul>
          {items.map(({ id, text }) => (
            <li key={id}>
              <span>{text}</span>
              <button
                type="button"
                className="remove-button"
                aria-label={`Remove ${text}`}
                onClick={() => removeItem(id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;
