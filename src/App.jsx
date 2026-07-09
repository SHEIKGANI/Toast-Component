import { useState } from "react";
import "./App.css";
import Notes from "./components/notes";

function App() {
  const [notes, setNotes] = useState([
    {
      id: 1,
      text: "Welcome to StickyNotes!",
    },
    {
      id: 2,
      text: "🖱️ Try Dragging Me Around Notes",
    },
    {
      id: 3,
      text: "💾 Saved to LocalStorage",
    },
    {
      id: 4,
      text: "🛑 Anti-Overlap Feature",
    },
  ]);

  const [note, setNote] = useState("");

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "5px",
          marginTop: "30px",
        }}
      >
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          style={{
            width: "300px",
            height: "40px",
            display: "flex",
            borderRadius: "10px",
          }}
        />
        <button
          style={{
            color: "white",
            backgroundColor: "black",
            borderRadius: "10px",
          }}
          onClick={() => {
            setNotes([...notes, { id: notes.length + 1, text: note }]);
            setNote("");
          }}
        >
          Add Note
        </button>
      </div>
      <Notes notes={notes} setNotes={setNotes} />
    </div>
  );
}

export default App;
