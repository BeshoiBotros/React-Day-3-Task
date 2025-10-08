import type React from "react";
import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
export const NotesComponent: React.FC = () => {
  const [notes, setNotes] = useState<string[]>([]);
  const [text, setText] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  const addNote = (note: string) => {
    if (!note.trim()) return;
    setNotes([...notes, note]);
    setText("");
  };

  useEffect(() => {
    const items = localStorage.getItem("notes");
    if (items) {
      setNotes(JSON.parse(items));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes, isLoaded]);

  return (
    <>
      <div className="container mt-4" style={{ maxWidth: "500px" }}>
        <h4 className="text-primary fw-bold mb-3 text-center">Notes</h4>

        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Write something..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button
            className="btn btn-primary fw-semibold"
            onClick={() => addNote(text)}
          >
            Add
          </button>
        </div>

        <ul className="list-group">
          {notes.length > 0 ? (
            notes.map((n, i) => (
              <li
                key={i}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                {n}
                <span className="badge bg-secondary">{i + 1}</span>
              </li>
            ))
          ) : (
            <li className="list-group-item text-muted text-center">
              No notes yet
            </li>
          )}
        </ul>
      </div>
    </>
  );
};
